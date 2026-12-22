import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { createServer } from 'vite'

const projectRoot = process.cwd()
const outputRoot = resolve(projectRoot, 'dist')
const htmlShell = await readFile(join(outputRoot, 'index.html'), 'utf8')
const server = await createServer({
  configFile: resolve(projectRoot, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
})

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

const escapeXml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;')

function normalizeOrigin(value) {
  if (!value) return ''
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
  return withProtocol.replace(/\/+$/, '')
}

function replaceMeta(html, selector, replacement) {
  return html.replace(selector, replacement)
}

function addCanonical(html, href) {
  const existing = /\s*<link\s+rel=["']canonical["'][^>]*>/gi
  const canonical = href ? `\n    <link rel="canonical" href="${escapeHtml(href)}" />` : ''
  if (existing.test(html)) return html.replace(existing, canonical)
  if (!canonical) return html
  return html.replace('</head>', `${canonical}\n  </head>`)
}

function setRouteMetadata(html, route, appMarkup, origin) {
  let result = html.replace('<div id="root"></div>', `<div id="root">${appMarkup}</div>`)
  result = result.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
  result = replaceMeta(result, /<meta\s+name="description"[^>]*\/>/i, `<meta name="description" content="${escapeHtml(route.description)}" />`)
  result = replaceMeta(result, /<meta\s+property="og:title"[^>]*\/>/i, `<meta property="og:title" content="${escapeHtml(route.title)}" />`)
  result = replaceMeta(result, /<meta\s+property="og:description"[^>]*\/>/i, `<meta property="og:description" content="${escapeHtml(route.description)}" />`)
  result = replaceMeta(result, /<meta\s+name="twitter:title"[^>]*\/>/i, `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`)
  result = replaceMeta(result, /<meta\s+name="twitter:description"[^>]*\/>/i, `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`)

  const canonicalUrl = origin ? `${origin}${route.path}` : ''
  result = addCanonical(result, canonicalUrl)
  if (origin) {
    const ogUrl = `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    if (/<meta\s+property="og:url"/i.test(result)) {
      result = replaceMeta(result, /<meta\s+property="og:url"[^>]*\/>/i, ogUrl)
    } else {
      result = result.replace('</head>', `    ${ogUrl}\n  </head>`)
    }
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: route.title,
    description: route.description,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    isPartOf: { '@type': 'WebSite', name: 'RBFiber', ...(origin ? { url: `${origin}/` } : {}) },
  }
  return result.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`)
}

try {
  const { routeEntries, renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
  const faqRouteCount = routeEntries.filter((route) => route.kind === 'faq').length
  if (faqRouteCount < 200) throw new Error(`Expected 200+ FAQ pages, found ${faqRouteCount}`)

  const titles = routeEntries.map((route) => route.title)
  const descriptions = routeEntries.map((route) => route.description)
  const paths = routeEntries.map((route) => route.path)
  if (new Set(titles).size !== titles.length) throw new Error('SEO page titles must be unique')
  if (new Set(descriptions).size !== descriptions.length) throw new Error('SEO page descriptions must be unique')
  if (new Set(paths).size !== paths.length) throw new Error('Static page routes must be unique')

  const origin = normalizeOrigin(process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'https://rbfiber.vercel.app')
  for (const route of routeEntries) {
    const rendered = renderPage(route.path)
    const pageHtml = setRouteMetadata(htmlShell, route, rendered, origin)
    const routeDirectory = route.path === '/' ? outputRoot : join(outputRoot, route.path.replace(/^\/+|\/+$/g, ''))
    await mkdir(routeDirectory, { recursive: true })
    await writeFile(join(routeDirectory, 'index.html'), pageHtml, 'utf8')
  }

  const robotsLines = ['User-agent: *', 'Allow: /']
  if (origin) {
    const sitemap = routeEntries.map((route) => `  <url><loc>${escapeXml(`${origin}${route.path}`)}</loc></url>`).join('\n')
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`
    await writeFile(join(outputRoot, 'sitemap.xml'), sitemapXml, 'utf8')
    robotsLines.push(`Sitemap: ${origin}/sitemap.xml`)
  }
  await writeFile(join(outputRoot, 'robots.txt'), `${robotsLines.join('\n')}\n`, 'utf8')

  console.log(`Pre-rendered ${routeEntries.length} unique pages (${faqRouteCount} FAQ answers, ${routeEntries.length - faqRouteCount} core and category pages).`)
  if (!origin) console.log('SITE_URL is not set yet; canonical URLs and sitemap will be written after the Vercel URL is configured.')
} finally {
  await server.close()
}
