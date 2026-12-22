import { useRef, useState } from 'react'
import {
  FaLocationDot,
  FaMagnifyingGlass,
  FaWhatsapp,
  FaArrowRight,
  FaCheck,
  FaXmark,
} from 'react-icons/fa6'
import { town, nearby, villages } from '../data/areas'

const mandals = Object.keys(villages).sort()
const areas = [
  ...town.map((name) => ({ name, group: 'Bhupalpally town' })),
  ...mandals.map((name) => ({
    name: name + ' mandal',
    group: 'Jayashankar Bhupalpally',
  })),
  ...mandals.flatMap((m) =>
    [...villages[m], ...(m === 'Bhupalpally' ? nearby : [])]
      .sort()
      .map((name) => ({ name, group: m + ' mandal' })),
  ),
]
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[\s.()-]/g, '')
    .replace(/gorlaveedu/g, 'gorlavedu')
    .replace(/gudadpall/g, 'gudadupall')
    .replace(/vajnapall/g, 'vajinepall')
    .replace(/manjoornagar|manjoornager|manzoornagar/g, 'manzoornagar')
    .replace(/pall[iey]/g, 'pally')
    .replace(/bhoopalap|bhupalap|bhoopalp/g, 'bhupalp')
    .replace(/ghanapur/g, 'ghanpur')
    .replace(/mahamutharam/g, 'mutharam')
    .replace(/manzur|manjoor|manjur/g, 'manzoor')
    .replace(/rajeev/g, 'rajiv')
    .replace(/subash/g, 'subhash')
    .replace(/kaleshwar/g, 'kaleswar')
}
const labelOf = (a) => a.name + ', ' + a.group
export default function AreaFinder({ whatsapp, standalone = false, onUse }) {
  const next = useRef(null)
  const [filter, setFilter] = useState('')
  const [query, setQuery] = useState('')
  const [chosen, setChosen] = useState('')
  const [limit, setLimit] = useState(8)
  const Heading = standalone ? 'h1' : 'h2'
  const key = normalize(query)
  const results = areas
    .filter(
      (a) =>
        (!filter || a.group === filter) && normalize(labelOf(a)).includes(key),
    )
    .sort(
      (a, b) =>
        Number(normalize(b.name).startsWith(key)) -
        Number(normalize(a.name).startsWith(key)),
    )
  function reset() {
    setLimit(8)
    setChosen('')
  }
  const area =
    chosen ||
    (query.trim() ? [query.trim(), filter].filter(Boolean).join(', ') : '')
  const msg =
    'Hello RBFiber, please check connection availability in ' +
    area.replace(/, Jayashankar Bhupalpally$/, '') +
    ', Jayashankar Bhupalpally district. What address details do you need?'
  return (
    <section id="coverage" className="area-section">
      <div className="page-shell">
        <div className="district">
          <FaLocationDot /> Jayashankar Bhupalpally district
        </div>
        <Heading>Check availability in your area</Heading>
        <p>
          Find your colony, nagar or village. Our team will confirm service at
          your address.
        </p>
        <div className="finder">
          <div className="area-inputs">
            <label>
              <FaMagnifyingGlass />
              <input
                type="search"
                aria-label="Search areas"
                placeholder="Search your area or village"
                maxLength={100}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  reset()
                }}
              />
            </label>
            <select
              aria-label="Filter by town or mandal"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value)
                setQuery('')
                reset()
              }}
            >
              <option value="">All areas</option>
              <option>Bhupalpally town</option>
              <optgroup label="Mandals">
                {mandals.map((m) => (
                  <option key={m}>{m} mandal</option>
                ))}
              </optgroup>
            </select>
          </div>
          <div className="area-caption">
            <strong aria-live="polite">
              {filter || query
                ? results.length +
                  (results.length === 1 ? ' match' : ' matches')
                : 'Popular areas'}
            </strong>
            <span>{mandals.length} mandals</span>
          </div>
          {results.length > 0 ? (
            <div className="area-list" key={filter + query}>
              {results.slice(0, limit).map((a) => (
                <button
                  key={labelOf(a)}
                  aria-pressed={chosen === labelOf(a)}
                  onClick={() => {
                    setChosen(labelOf(a))
                    requestAnimationFrame(() =>
                      next.current?.scrollIntoView({ block: 'nearest' }),
                    )
                  }}
                >
                  <span>
                    {a.name}
                    <small>{a.group}</small>
                  </span>
                  {chosen === labelOf(a) ? <FaCheck /> : <FaArrowRight />}
                </button>
              ))}
            </div>
          ) : (
            <p>No match found. Check the spelling or use your entry below.</p>
          )}
          {results.length > 8 && (
            <button
              className="more-areas"
              onClick={() => setLimit(limit === 8 ? results.length : 8)}
            >
              {limit === 8
                ? 'Show all ' + results.length + ' areas'
                : 'Show fewer areas'}
            </button>
          )}
          <div ref={next} className="area-next" aria-live="polite">
            {area ? (
              <>
                <div>
                  <small>{chosen ? 'Selected area' : 'Use your entry'}</small>
                  <strong>{area}</strong>
                </div>
                <button
                  aria-label="Clear selection"
                  onClick={() => {
                    setQuery('')
                    reset()
                  }}
                >
                  <FaXmark />
                </button>
                <a
                  className="ask-area"
                  href={whatsapp + '?text=' + encodeURIComponent(msg)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp />
                  Ask on WhatsApp
                </a>
                <a href="#book" onClick={() => onUse(area)}>
                  Use in booking <FaArrowRight />
                </a>
              </>
            ) : (
              <span>
                Can’t find your area? Type its name above to request a manual
                check.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
