import { useEffect, useState } from 'react'
import AreaFinder from './components/AreaFinder.jsx'

import {
  categoryByPath,
  faqByPath,
  faqCategories,
  faqPages,
  getPageSeo,
  helpHubSeo,
  serviceByPath,
} from './data/seoPages.js'
import {
  FaBars,
  FaXmark,
  FaWifi,
  FaTv,
  FaDisplay,
  FaBuilding,
  FaLayerGroup,
  FaLocationDot,
  FaPhone,
  FaWhatsapp,
  FaHeadset,
  FaArrowRight,
  FaCheck,
} from 'react-icons/fa6'
import './App.css'
import './design.css'
import './areas.css'

const currentYear = new Date().getFullYear()
const bookingNumber = '+91 83674 22840'
const bookingTel = 'tel:+918367422840'
const bookingWhatsApp = 'https://wa.me/918367422840'

const internetPlans = [
  { term: '1 month', price: '₹499', monthly: '₹499 / month' },
  { term: '3 months', price: '₹1,499', monthly: '₹499.67 / month' },
  { term: '6 months', price: '₹2,399', monthly: '₹399.83 / month' },
  {
    term: '12 months',
    price: '₹4,499',
    monthly: '₹374.92 / month',
    best: true,
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="arrow-icon">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="whatsapp-icon">
      <path d="M20.2 11.8a8.1 8.1 0 0 1-11.9 7.1L4 20l1.2-4.1a8.1 8.1 0 1 1 15-4.1Z" />
      <path d="M9.1 8.3c.3-.7.6-.7 1-.7h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.8c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .4-.2 1.2-.6 1.6-.5.5-1.2.7-2 .6-1.1-.2-2.5-.8-3.9-2-1.2-1-2.1-2.4-2.4-3.4-.3-.9-.1-1.7.5-2.3Z" />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      <path d="M2.8 8.7a14 14 0 0 1 18.4 0M6.2 12.1a8.8 8.8 0 0 1 11.6 0M9.5 15.5a4 4 0 0 1 5 0M12 19h.01" />
    </svg>
  )
}

function TvIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      <rect x="3" y="5" width="18" height="13" rx="2" />
      <path d="m8 21 4-3 4 3M8 2l4 3 4-3" />
    </svg>
  )
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      <path d="M4 21V5l8-3 8 3v16M2 21h20M8 8h1m6 0h1M8 12h1m6 0h1M8 16h1m6 0h1M11 21v-3h2v3" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      <path d="M7.2 3.5 4.6 5.2c-.9.6-.9 2.2-.1 4 2.2 4.9 5.4 8.1 10.3 10.3 1.8.8 3.4.8 4-.1l1.7-2.6-4.1-3-2.1 2c-2.5-1.1-4.3-2.9-5.4-5.4l2-2.1z" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="service-icon">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

const services = [
  ['Fiber Broadband', '/wifi-in-bhupalpally/'],
  ['Digital TV', '/digital-tv-in-bhupalpally/'],
  ['IPTV + Internet', '/iptv-in-bhupalpally/'],
  ['Business', '/business-internet-bhupalpally/'],
]

function Header({ isHome = false }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!event.target.closest('.rb-row')) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])
  const home = isHome ? '' : '/'
  return (
    <header
      className="rb-head"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="rb-info">
        <div className="page-shell">
          <a href={home + '#coverage'}>
            <FaLocationDot /> Bhupalpally, Telangana
          </a>
          <a href={home + '#about'}>About us</a>
          <a href={home + '#contact'}>Contact</a>
          <a href={bookingTel}>
            <FaPhone /> {bookingNumber}
          </a>
        </div>
      </div>
      <div className="page-shell rb-row">
        <a href="/" className="rb-brand">
          <img src="/rb-logo.png" alt="" />
          RB<span>Fiber</span>
        </a>
        <nav
          id="primary"
          aria-label="Main"
          className={open ? 'expanded' : ''}
          onClick={() => setOpen(false)}
        >
          {services.map(([title, url]) => (
            <a key={url} href={url}>
              {title}
            </a>
          ))}
          <a href="/plans-and-prices/">Plans</a>
          <a href="/check-rbfiber-availability/">Coverage</a>
          <a href="/help/">Support</a>
          <a className="compact" href={home + '#about'}>
            About us
          </a>
          <a className="compact" href={home + '#contact'}>
            Contact
          </a>
        </nav>
        <a
          className="connect"
          href={home + '#book'}
          onClick={() => setOpen(false)}
        >
          Get connection
        </a>
        <button
          type="button"
          className="compact"
          aria-controls="primary"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}

const shortcuts = [
  [FaWifi, 'New connection', '#book'],
  [FaLayerGroup, 'View plans', '#plans'],
  [FaLocationDot, 'Check coverage', '#coverage'],
  [FaWhatsapp, 'WhatsApp', bookingWhatsApp],
  [FaPhone, 'Call us', bookingTel],
  [FaHeadset, 'Get help', '/help/'],
]

function Hero() {
  return (
    <>
      <section className="campaign" id="top">
        <img src="/art/family.webp" alt="" fetchPriority="high" />
        <div className="page-shell">
          <h1>
            Fast internet.
            <br />
            Happy homes.
          </h1>
          <p>
            50 Mbps fiber broadband in Bhupalpally
            <br /> from <strong>₹499/month.</strong>
          </p>
          <div>
            <a href="#plans">
              Explore plans <FaArrowRight />
            </a>
            <a href="#coverage">Check availability</a>
          </div>
        </div>
      </section>
      <nav className="page-shell shortcuts" aria-label="Quick actions">
        {shortcuts.map(([Icon, title, url]) => (
          <a href={url} key={title}>
            <Icon />
            {title}
          </a>
        ))}
      </nav>
      <section className="page-shell offerings" id="services">
        <h2>Our services</h2>
        <div>
          {services.map(([title, url], i) => (
            <a key={url} href={url}>
              <img src={'/art/service-' + i + '.webp'} alt="" />
              <span>
                {title}
                <FaArrowRight />
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

const offers = [
  {
    name: 'Home Wi-Fi',
    icon: FaWifi,
    benefits: ['50 Mbps fiber internet', 'Free installation', 'No GST'],
    options: internetPlans.map((p) => [p.term, p.price, p.monthly]),
  },
  {
    name: 'IPTV + Internet',
    icon: FaTv,
    benefits: ['Home internet + 300+ channels', 'Free installation', 'No GST'],
    options: [['Monthly bundle', '₹649']],
  },
  {
    name: 'Digital TV',
    icon: FaDisplay,
    benefits: [
      'Digital cable television',
      'Local installation support',
      'Ask about channel availability',
    ],
    options: [
      ['SD', '₹299'],
      ['HD', '₹400'],
      ['Yearly pack', '₹3,199', 'About ₹267 / month'],
    ],
  },
]
const planLabel = (offer, [term, price]) =>
  offer.name + ' · ' + term + ' — ' + price
const defaultPlan = planLabel(offers[1], offers[1].options[0])
const choices = offers.flatMap((offer) =>
  offer.options.map((option) => planLabel(offer, option)),
)

function Offer({ offer, onChoose }) {
  const [index, setIndex] = useState(0)
  const option = offer.options[index]
  const Icon = offer.icon
  return (
    <article
      className={'offer' + (offer.options.length === 1 ? ' bundle' : '')}
    >
      <h3>
        <Icon />
        {offer.name}
      </h3>
      <div className="rate">
        <b>{option[1]}</b> /{' '}
        {index === 0 || option[0] === 'HD'
          ? 'month'
          : option[0] === 'Yearly pack'
            ? 'year'
            : option[0]}
      </div>
      <div className="terms">
        {offer.options.length === 1 ? (
          <strong>Monthly bundle</strong>
        ) : (
          offer.options.map(([term], i) => (
            <button
              key={term}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {term}
            </button>
          ))
        )}
      </div>
      <small>
        {option[2] ||
          (offer.name === 'Digital TV'
            ? 'Monthly TV subscription'
            : 'Internet and TV in one plan')}
      </small>
      <ul>
        {offer.benefits.map((item) => (
          <li key={item}>
            <FaCheck />
            {item}
          </li>
        ))}
      </ul>
      <a href="#book" onClick={() => onChoose(planLabel(offer, option))}>
        Choose plan <FaArrowRight />
      </a>
    </article>
  )
}

function Plans({ onChoose }) {
  return (
    <section id="plans" className="pricing">
      <div className="page-shell">
        <h2>Popular plans</h2>
        <div className="offers">
          {offers.map((offer) => (
            <Offer key={offer.name} offer={offer} onChoose={onChoose} />
          ))}
        </div>
        <a className="enterprise" href="/business-internet-bhupalpally/">
          <FaBuilding />
          Business fiber up to 10 Gbps <FaArrowRight />
        </a>
      </div>
    </section>
  )
}

function Booking({ plan, setPlan, area, setArea }) {
  const [form, setForm] = useState({ name: '', mobile: '' })
  const message = `Hi RBFiber, I want to check availability in Jayashankar Bhupalpally and book a connection. Name: ${form.name}. My mobile: ${form.mobile}. Area/address: ${area}. Plan: ${plan}.`
  const canSend =
    form.name.trim() &&
    /^(?:91)?[6-9]\d{9}$/.test(form.mobile.replace(/[+\s-]/g, '')) &&
    area.trim()
  const whatsappHref = `${bookingWhatsApp}?text=${encodeURIComponent(message)}`

  return (
    <section className="section booking-section" id="book">
      <div className="page-shell booking-layout">
        <div className="booking-copy">
          <div className="section-kicker">CONNECTION ENQUIRY</div>
          <h2>Get connected with RBFiber.</h2>
          <p>
            Provide your contact details, service area and preferred plan. A
            pre-filled enquiry will open in WhatsApp for you to review before
            sending it to our team.
          </p>
          <div className="booking-contact-card">
            <span className="contact-round">
              <WifiIcon />
            </span>
            <span>
              <small>Call RBFiber</small>
              <strong>{bookingNumber}</strong>
            </span>
            <a
              href={bookingTel}
              aria-label={`Call RBFiber at ${bookingNumber}`}
            >
              <ArrowIcon diagonal />
            </a>
          </div>
          <div className="booking-note">
            <span>✓</span> Free installation on listed home internet offers
          </div>
        </div>

        <form
          className="booking-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="form-head">
            <span>BOOKING ENQUIRY</span>
            <strong>Our team will help you confirm availability.</strong>
          </div>
          <label>
            Full name
            <input
              autoComplete="name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="Enter your full name"
            />
          </label>
          <label>
            Contact mobile number
            <input
              autoComplete="tel"
              inputMode="tel"
              value={form.mobile}
              onChange={(event) =>
                setForm({ ...form, mobile: event.target.value })
              }
              placeholder="10-digit mobile number"
            />
          </label>
          {form.mobile &&
            !/^(?:91)?[6-9]\d{9}$/.test(form.mobile.replace(/[+\s-]/g, '')) && (
              <small role="status">Enter a valid Indian mobile number.</small>
            )}
          <label>
            Service address or area
            <input
              autoComplete="street-address"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              placeholder="Street, colony, or nearby landmark"
            />
          </label>
          <label>
            Connection you’re interested in
            <select
              value={plan}
              onChange={(event) => setPlan(event.target.value)}
            >
              {choices.map((label) => (
                <option key={label}>{label}</option>
              ))}
              <option>Business connectivity</option>
            </select>
          </label>
          <a
            className={`button button-primary form-submit${canSend ? '' : ' form-disabled'}`}
            href={canSend ? whatsappHref : '#book'}
            target={canSend ? '_blank' : undefined}
            rel={canSend ? 'noreferrer' : undefined}
            aria-disabled={!canSend}
            onClick={(event) => {
              if (!canSend) event.preventDefault()
            }}
          >
            <WhatsAppIcon /> Review enquiry in WhatsApp <ArrowIcon diagonal />
          </a>
          <small className="form-privacy">
            Your enquiry opens in WhatsApp. RBFiber does not store this form on
            the website.
          </small>
        </form>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="page-shell about-layout">
        <div className="about-copy">
          <div className="section-kicker">ABOUT RBFIBER</div>
          <h2>Local connectivity for Bhupalpally homes and businesses.</h2>
          <p>
            RBFiber provides home Wi-Fi, IPTV, digital television and business
            internet in and around Bhupalpally. Our local team can help you
            compare services and confirm availability at your address before
            installation.
          </p>
          <div className="about-actions">
            <a className="button button-primary" href="/plans-and-prices/">
              View plans and services <ArrowIcon />
            </a>
            <a className="about-text-link" href="#contact">
              Contact our team <ArrowIcon />
            </a>
          </div>
        </div>
        <div className="about-service-list" aria-label="RBFiber services">
          <a className="about-service-item" href="/wifi-in-bhupalpally/">
            <span className="about-service-icon">
              <WifiIcon />
            </span>
            <span>
              <strong>Home Wi-Fi</strong>
              <small>Plans for streaming, study and everyday work.</small>
            </span>
            <ArrowIcon diagonal />
          </a>
          <a className="about-service-item" href="/iptv-in-bhupalpally/">
            <span className="about-service-icon">
              <TvIcon />
            </span>
            <span>
              <strong>IPTV and digital TV</strong>
              <small>Television options for family entertainment.</small>
            </span>
            <ArrowIcon diagonal />
          </a>
          <a
            className="about-service-item"
            href="/business-internet-bhupalpally/"
          >
            <span className="about-service-icon">
              <BuildingIcon />
            </span>
            <span>
              <strong>Business connectivity</strong>
              <small>
                Internet options for offices and commercial locations.
              </small>
            </span>
            <ArrowIcon diagonal />
          </a>
          <div className="about-location-note">
            <MapPinIcon />
            <span>
              <strong>Bhupalpally, Telangana 506169</strong>
              <small>
                Address-level serviceability is confirmed by our local team.
              </small>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="page-shell">
        <div className="section-heading heading-row contact-heading">
          <div>
            <div className="section-kicker">CONTACT RBFIBER</div>
            <h2>Speak with our local team.</h2>
          </div>
          <p>
            Contact us about plans, installation or service availability. For a
            precise check, share your street or a nearby landmark.
          </p>
        </div>
        <div className="contact-method-grid">
          <a className="contact-method-card" href={bookingTel}>
            <span className="contact-method-icon">
              <PhoneIcon />
            </span>
            <span className="contact-method-copy">
              <small>CALL RBFIBER</small>
              <strong>{bookingNumber}</strong>
              <span>Plans, installation and support enquiries</span>
            </span>
            <ArrowIcon diagonal />
          </a>
          <a
            className="contact-method-card"
            href={bookingWhatsApp}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-method-icon">
              <WhatsAppIcon />
            </span>
            <span className="contact-method-copy">
              <small>MESSAGE US</small>
              <strong>WhatsApp RBFiber</strong>
              <span>Share your area and preferred plan</span>
            </span>
            <ArrowIcon diagonal />
          </a>
          <a
            className="contact-method-card"
            href="/check-rbfiber-availability/"
          >
            <span className="contact-method-icon">
              <MapPinIcon />
            </span>
            <span className="contact-method-copy">
              <small>LOCAL SERVICE AREA</small>
              <strong>Bhupalpally 506169</strong>
              <span>Search colonies, mandals and villages</span>
            </span>
            <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </section>
  )
}

const featuredFaqPaths = [
  '/help/plans-and-pricing/what-speed-is-the-499-wifi-plan/',
  '/help/plans-and-pricing/iptv-internet-combo-price/',
  '/help/coverage-and-booking/map-location-check-accuracy/',
  '/help/wifi-and-speed-guides/choose-wifi-speed-by-devices/',
  '/help/iptv-and-digital-tv/digital-tv-sd-vs-hd/',
  '/help/business-connectivity/business-speed-up-to-10gbps/',
]

function HomeFaqs() {
  const featured = featuredFaqPaths
    .map((path) => faqByPath.get(path))
    .filter(Boolean)
  return (
    <section className="section home-faq-section" id="faqs">
      <div className="page-shell">
        <div className="section-heading heading-row">
          <div>
            <div className="section-kicker">CUSTOMER SUPPORT</div>
            <h2>Frequently asked questions</h2>
          </div>
          <a className="faq-browse-link" href="/help/">
            All {faqPages.length} questions <ArrowIcon />
          </a>
        </div>
        <div className="home-faq-grid">
          {featured.map((faq) => (
            <details
              name="home-answers"
              className="home-faq-card"
              key={faq.path}
            >
              <summary>
                <span>{faq.question}</span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>{faq.answer}</p>
              <a href={faq.path}>
                Read the full answer <ArrowIcon />
              </a>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSearch({ questions, placeholder = 'Search a question or topic' }) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const results = normalizedQuery
    ? questions.filter((item) =>
        `${item.question} ${item.answer} ${item.category}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : []

  return (
    <div className="faq-search-wrap">
      <label className="faq-search-label" htmlFor="faq-search">
        Search RBFiber help
      </label>
      <div className="faq-search-box">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          id="faq-search"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setQuery('')
          }}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
        />
      </div>
      {normalizedQuery && (
        <div className="faq-search-results" role="status">
          {results.length ? (
            results.map((faq) => (
              <a key={faq.path} href={faq.path}>
                <span>{faq.question}</span>
                <ArrowIcon diagonal />
              </a>
            ))
          ) : (
            <p>No matching answers yet. Call RBFiber at {bookingNumber}.</p>
          )}
        </div>
      )}
    </div>
  )
}

const topicIcons = [
  FaLayerGroup,
  FaLocationDot,
  FaWifi,
  FaHeadset,
  FaTv,
  FaBuilding,
]
function HelpLibrary() {
  return (
    <>
      <Header />
      <main className="help-page">
        <section className="help-hero">
          <div className="page-shell help-hero-grid">
            <div>
              <div className="section-kicker">RBFIBER HELP CENTRE</div>
              <h1>
                Answers for a<br />
                <em>better connection.</em>
              </h1>
              <p>
                Search simple guides about Wi-Fi plans, coverage, IPTV, digital
                TV and business internet in Bhupalpally.
              </p>
              <FaqSearch questions={faqPages} />
            </div>
            <div className="help-hero-art">
              <img
                src="/art/fiber-network.svg"
                alt="RBFiber network illustration connecting homes and local businesses"
              />
              <span className="help-count">
                <strong>{faqPages.length}+</strong>
                <small>answers to explore</small>
              </span>
            </div>
          </div>
        </section>
        <section className="help-library-section page-shell">
          <div className="help-section-title">
            <div>
              <div className="section-kicker">BROWSE BY TOPIC</div>
              <h2>Find the right answer.</h2>
            </div>
            <span>{faqPages.length} helpful questions</span>
          </div>
          <div className="help-category-grid">
            {faqCategories.map((category, index) => {
              const TopicIcon = topicIcons[index] || FaHeadset
              return (
                <a
                  className="help-category-card"
                  href={category.path}
                  key={category.slug}
                >
                  <span className="help-category-number">
                    <TopicIcon />
                  </span>
                  <strong>{category.name}</strong>
                  <p>{category.intro}</p>
                  <small>
                    {category.count} answers <ArrowIcon />
                  </small>
                </a>
              )
            })}
          </div>
          <div className="popular-faqs">
            <div className="help-section-title">
              <div>
                <div className="section-kicker">POPULAR QUESTIONS</div>
                <h2>Common questions</h2>
              </div>
            </div>
            <div className="popular-faq-grid">
              {featuredFaqPaths
                .map((path) => faqByPath.get(path))
                .filter(Boolean)
                .map((faq) => (
                  <a href={faq.path} key={faq.path}>
                    <span>{faq.category}</span>
                    <strong>{faq.question}</strong>
                    <ArrowIcon diagonal />
                  </a>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function FaqCategoryPage({ category }) {
  const questions = faqPages.filter((faq) => faq.categorySlug === category.slug)
  return (
    <>
      <Header />
      <main className="help-page">
        <section className="category-hero">
          <div className="page-shell">
            <div className="breadcrumbs">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/help/">Help</a>
              <span>/</span>
              <span>{category.name}</span>
            </div>
            <div className="section-kicker">
              RBFIBER HELP · {questions.length} ANSWERS
            </div>
            <h1>
              {category.name}
              <br />
              <em>made simple.</em>
            </h1>
            <p>{category.intro}</p>
            <FaqSearch
              questions={questions}
              placeholder={`Search ${category.name.toLowerCase()}`}
            />
          </div>
        </section>
        <section className="category-question-list page-shell">
          <div className="help-section-title">
            <div>
              <div className="section-kicker">QUESTIONS & ANSWERS</div>
              <h2>Choose a question.</h2>
            </div>
            <a href="/help/" className="text-link">
              All help topics <ArrowIcon />
            </a>
          </div>
          <div className="question-list-grid">
            {questions.map((faq, index) => (
              <a className="question-list-item" href={faq.path} key={faq.path}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{faq.question}</strong>
                <ArrowIcon diagonal />
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function FaqArticlePage({ page }) {
  const siblingFaqs = faqPages.filter(
    (faq) => faq.categorySlug === page.categorySlug && faq.path !== page.path,
  )
  const related = siblingFaqs.slice(
    Math.max(0, page.index - 1),
    Math.max(0, page.index - 1) + 3,
  )
  const otherRelated =
    related.length >= 3
      ? related
      : [
          ...related,
          ...siblingFaqs
            .filter((faq) => !related.includes(faq))
            .slice(0, 3 - related.length),
        ]
  const artwork =
    page.categorySlug === 'business-connectivity'
      ? '/art/business-connectivity.svg'
      : page.categorySlug === 'iptv-and-digital-tv'
        ? '/art/iptv-home.svg'
        : '/art/fiber-network.svg'
  return (
    <>
      <Header />
      <main className="help-page">
        <section className="article-hero">
          <div className="page-shell">
            <div className="breadcrumbs">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/help/">Help</a>
              <span>/</span>
              <a href={`/help/${page.categorySlug}/`}>{page.category}</a>
            </div>
            <div className="article-hero-layout">
              <div>
                <span className="article-kicker">
                  {page.category} · RBFiber Bhupalpally
                </span>
                <h1>{page.question}</h1>
                <p>{page.answer}</p>
              </div>
              <div className="article-hero-image">
                <img
                  src={artwork}
                  alt="RBFiber illustration for the selected help topic"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="article-content page-shell">
          <article className="answer-card">
            <div className="answer-card-top">
              <span className="answer-check">✓</span>
              <span>THE SHORT ANSWER</span>
            </div>
            <h2>{page.question}</h2>
            <p>{page.answer}</p>
            <div className="answer-next-step">
              <strong>Need help with your address?</strong>
              <span>
                RBFiber can check your exact location and plan options.
              </span>
              <a href={bookingWhatsApp} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> WhatsApp {bookingNumber} <ArrowIcon diagonal />
              </a>
            </div>
          </article>
          <aside className="article-sidebar">
            <div className="sidebar-card">
              <span className="section-kicker">RELATED TOPIC</span>
              <h3>{page.category}</h3>
              <p>Browse more practical answers in this help section.</p>
              <a href={`/help/${page.categorySlug}/`}>
                View all answers <ArrowIcon />
              </a>
            </div>
            <div className="sidebar-contact">
              <span>Speak to RBFiber</span>
              <a href={bookingTel}>{bookingNumber}</a>
              <small>Bhupalpally · 506169</small>
            </div>
          </aside>
          <div className="related-questions">
            <div className="section-kicker">KEEP EXPLORING</div>
            <h2>Related questions</h2>
            <div className="related-grid">
              {otherRelated.map((faq) => (
                <a href={faq.path} key={faq.path}>
                  <span>{faq.category}</span>
                  <strong>{faq.question}</strong>
                  <ArrowIcon diagonal />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ServiceLandingPage({ page }) {
  const [plan, setPlan] = useState(defaultPlan)
  const [area, setArea] = useState('')
  if (page.path === '/check-rbfiber-availability/')
    return (
      <>
        <Header />
        <main>
          <AreaFinder standalone whatsapp={bookingWhatsApp} onUse={setArea} />
          <Booking
            plan={plan}
            setPlan={setPlan}
            area={area}
            setArea={setArea}
          />
          <HomeFaqs />
        </main>
        <Footer />
      </>
    )
  const isPricing = page.path === '/plans-and-prices/'
  const imageIndex = services.findIndex(([, url]) => url === page.path)
  const relatedFaqs = page.faqSlugs
    .map((slug) => faqPages.find((faq) => faq.slug === slug))
    .filter(Boolean)
  const bookingMessage = encodeURIComponent(
    `Hello RBFiber, I want to ask about ${page.category} in Bhupalpally. Please check my address and share the current plan details.`,
  )

  return (
    <>
      <Header />
      <main className="service-page">
        {isPricing ? (
          <>
            <section className="price-banner">
              <div className="page-shell">
                <span>RBFIBER · BHUPALPALLY</span>
                <h1>{page.heading}</h1>
                <p>Choose a payment term or TV pack to see your total price.</p>
              </div>
            </section>
            <Plans onChoose={setPlan} />
          </>
        ) : (
          <section className="service-hero">
            <div className="page-shell service-hero-grid">
              <div>
                <div className="breadcrumbs">
                  <a href="/">Home</a>
                  <span>/</span>
                  <span>{page.category}</span>
                </div>
                <div className="section-kicker">{page.eyebrow}</div>
                <h1>{page.heading}</h1>
                <p>{page.intro}</p>
                <div className="service-offer">{page.offer}</div>
                <div className="service-hero-actions">
                  <a
                    className="button button-primary"
                    href={`${bookingWhatsApp}?text=${bookingMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon /> Enquire on WhatsApp <ArrowIcon diagonal />
                  </a>
                  <a className="button button-light" href="/#plans">
                    Compare plans
                  </a>
                </div>
              </div>
              <div className="service-hero-art">
                <img
                  src={
                    imageIndex < 0
                      ? page.image
                      : `/art/service-${imageIndex}.webp`
                  }
                  alt=""
                />
              </div>
            </div>
          </section>
        )}
        <section className="page-shell service-detail-section">
          {!isPricing && (
            <div className="service-highlight-grid">
              {page.highlights.map((highlight, index) => (
                <div className="service-highlight" key={highlight}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{highlight}</p>
                </div>
              ))}
            </div>
          )}
          <div className="service-detail-layout">
            <div className="service-detail-main">
              <div className="section-kicker">
                CLEAR DETAILS BEFORE YOU BOOK
              </div>
              <h2>{page.detailTitle}</h2>
              <div className="service-detail-table">
                {page.details.map(([label, value, note]) => (
                  <div className="service-detail-row" key={label}>
                    <strong>{label}</strong>
                    <b>{value}</b>
                    <span>{note}</span>
                  </div>
                ))}
              </div>
              <p className="service-detail-note">
                Plan price, availability, speed and equipment can depend on your
                address and the current offer. Ask RBFiber to confirm details
                before booking.
              </p>
            </div>
            <aside className="service-contact-card">
              <span className="section-kicker">LOCAL HELP</span>
              <h3>Check your address with the team.</h3>
              <p>
                Share your street or a nearby landmark in Bhupalpally. RBFiber
                can confirm serviceability and answer questions about this plan.
              </p>
              <a className="button button-primary" href={bookingTel}>
                Call {bookingNumber}
              </a>
              <a
                className="service-contact-whatsapp"
                href={`${bookingWhatsApp}?text=${bookingMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon /> WhatsApp RBFiber <ArrowIcon diagonal />
              </a>
            </aside>
          </div>
          {relatedFaqs.length > 0 && (
            <section className="service-related">
              <div className="section-kicker">RELATED ANSWERS</div>
              <h2>More help before you choose.</h2>
              <div className="related-grid">
                {relatedFaqs.map((faq) => (
                  <a href={faq.path} key={faq.path}>
                    <span>{faq.category}</span>
                    <strong>{faq.question}</strong>
                    <ArrowIcon diagonal />
                  </a>
                ))}
              </div>
            </section>
          )}
        </section>
        {isPricing && (
          <Booking
            plan={plan}
            setPlan={setPlan}
            area={area}
            setArea={setArea}
          />
        )}
      </main>
      <Footer />
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="not-found-page page-shell">
        <div className="section-kicker">404 · PAGE NOT FOUND</div>
        <h1>
          Let’s get you
          <br />
          <em>back online.</em>
        </h1>
        <p>
          This page may have moved. Browse RBFiber plans or find an answer in
          the help centre.
        </p>
        <div>
          <a className="button button-primary" href="/">
            Go to RBFiber home <ArrowIcon />
          </a>
          <a className="button button-light" href="/help/">
            Browse FAQs
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}

function SiteMeta({ meta }) {
  useEffect(() => {
    if (!meta || typeof document === 'undefined') return
    document.title = meta.title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', meta.description)
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', meta.title)
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    )
    if (ogDescription) ogDescription.setAttribute('content', meta.description)
  }, [meta])
  return null
}

function Footer() {
  return (
    <footer className="site-footer">
      <a
        className="wa-float"
        aria-label="Chat with RBFiber on WhatsApp"
        href={
          bookingWhatsApp +
          '?text=' +
          encodeURIComponent(
            'Hello RBFiber, I need help with an internet or TV connection.',
          )
        }
        target="_blank"
        rel="noreferrer"
      >
        <FaWhatsapp />
      </a>
      <div className="page-shell footer-main">
        <div className="footer-about">
          <a className="brand footer-brand" href="/" aria-label="RBFiber home">
            <img className="brand-mark" src="/rb-logo.png" alt="" />
            <span className="brand-copy">
              <strong>
                RB<span>FIBER</span>
              </strong>
              <small>FIBER FOR EVERYDAY LIFE</small>
            </span>
          </a>
          <p>
            Local internet, IPTV and digital TV for homes and businesses in
            Bhupalpally, Telangana 506169.
          </p>
          <a className="footer-number" href={bookingTel}>
            Call {bookingNumber} <ArrowIcon diagonal />
          </a>
        </div>
        <nav className="footer-column" aria-label="RBFiber services">
          <h2>Explore services</h2>
          <a href="/plans-and-prices/">Plans &amp; prices</a>
          <a href="/wifi-in-bhupalpally/">Home Wi-Fi</a>
          <a href="/iptv-in-bhupalpally/">IPTV + internet</a>
          <a href="/digital-tv-in-bhupalpally/">Digital TV</a>
          <a href="/business-internet-bhupalpally/">Business internet</a>
        </nav>
        <nav className="footer-column" aria-label="Customer support">
          <h2>Customer support</h2>
          <a href="/#about">About RBFiber</a>
          <a href="/#contact">Contact local team</a>
          <a href="/check-rbfiber-availability/">Check coverage</a>
          <a href="/#book">Book a connection</a>
          <a href="/help/">FAQs &amp; help centre</a>
          <a href="/help/wifi-and-speed-guides/">Wi-Fi guides</a>
          <a href="/help/iptv-and-digital-tv/">TV &amp; IPTV help</a>
        </nav>
        <div className="footer-column footer-social-column">
          <h2>Follow RB News</h2>
          <a
            href="https://www.instagram.com/rb_news"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <ArrowIcon diagonal />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100092609413683"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook <ArrowIcon diagonal />
          </a>
          <a
            href="https://www.youtube.com/channel/UCoHh8kMOvBxUivk0fcaPUOw"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube <ArrowIcon diagonal />
          </a>
          <small>RB News · Bhupalpally</small>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© {currentYear} RBFiber. Bhupalpally, Telangana 506169.</span>
        <a href="/help/">Need help? Browse all FAQs</a>
        <span>Internet · IPTV · Digital TV</span>
      </div>
    </footer>
  )
}

function HomePage() {
  const [plan, setPlan] = useState(defaultPlan)
  const [area, setArea] = useState('')
  return (
    <>
      <Header isHome />
      <main className="w-full">
        <Hero />
        <Plans onChoose={setPlan} />
        <AreaFinder whatsapp={bookingWhatsApp} onUse={setArea} />
        <AboutSection />
        <Booking plan={plan} setPlan={setPlan} area={area} setArea={setArea} />
        <ContactSection />
        <HomeFaqs />
      </main>
      <Footer />
    </>
  )
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  const leading = pathname.startsWith('/') ? pathname : `/${pathname}`
  return leading.endsWith('/') ? leading : `${leading}/`
}

export default function App({ pathname }) {
  const path = normalizePath(
    pathname ||
      (typeof window !== 'undefined' ? window.location.pathname : '/'),
  )
  const faq = faqByPath.get(path)
  const category = categoryByPath.get(path)
  const service = serviceByPath.get(path)
  const meta = getPageSeo(path) || {
    title: 'RBFiber | Home Wi-Fi, IPTV & Digital TV in Bhupalpally',
    description:
      'Book RBFiber internet, IPTV and digital TV in Bhupalpally, Telangana.',
  }

  if (path === '/')
    return (
      <>
        <SiteMeta meta={meta} />
        <HomePage />
      </>
    )
  if (path === '/help/')
    return (
      <>
        <SiteMeta meta={helpHubSeo} />
        <HelpLibrary />
      </>
    )
  if (category)
    return (
      <>
        <SiteMeta meta={meta} />
        <FaqCategoryPage category={category} />
      </>
    )
  if (faq)
    return (
      <>
        <SiteMeta meta={meta} />
        <FaqArticlePage page={faq} />
      </>
    )
  if (service)
    return (
      <>
        <SiteMeta meta={meta} />
        <ServiceLandingPage page={service} />
      </>
    )
  return (
    <>
      <SiteMeta
        meta={{
          title: 'Page not found | RBFiber',
          description: 'Find RBFiber plans and support for Bhupalpally.',
        }}
      />
      <NotFoundPage />
    </>
  )
}
