import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { faqCategories, faqPages, homeSeo, helpHubSeo, servicePages } from './data/seoPages.js'

export const routeEntries = [
  { path: '/', ...homeSeo, kind: 'home' },
  { path: '/help/', ...helpHubSeo, kind: 'hub' },
  ...faqCategories.map((category) => ({
    path: category.path,
    title: `${category.name} FAQs | RBFiber Bhupalpally`,
    description: `${category.intro} Browse ${category.count} answers from RBFiber for Bhupalpally, Telangana.`,
    kind: 'category',
  })),
  ...faqPages.map((faq) => ({
    path: faq.path,
    title: faq.title,
    description: faq.description,
    kind: 'faq',
  })),
  ...servicePages.map((page) => ({
    path: page.path,
    title: page.title,
    description: page.description,
    kind: 'service',
  })),
]

export function renderPage(path) {
  return renderToString(<App pathname={path} />)
}
