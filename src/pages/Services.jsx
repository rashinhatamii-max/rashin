import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import Carousel from '../components/Carousel'
import CtaBand from '../components/CtaBand'
import {
  services,
  categories,
  industries,
  equipmentTypes,
  methods,
} from '../data/services'

const sortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'az', label: 'Name A–Z' },
  { value: 'category', label: 'Category' },
]

export default function Services() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [industry, setIndustry] = useState('All')
  const [equipment, setEquipment] = useState('All')
  const [method, setMethod] = useState('All')
  const [labOnly, setLabOnly] = useState(false)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    const fromUrl = params.get('category')
    if (fromUrl) setCategory(fromUrl)
  }, [params])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = services.filter((s) => {
      const haystack = [
        s.title,
        s.summary,
        s.category,
        ...s.industries,
        ...s.equipment,
        ...s.methods,
        ...s.standards,
      ]
        .join(' ')
        .toLowerCase()

      return (
        (!q || haystack.includes(q)) &&
        (category === 'All' || s.category === category) &&
        (industry === 'All' || s.industries.includes(industry)) &&
        (equipment === 'All' || s.equipment.includes(equipment)) &&
        (method === 'All' || s.methods.includes(method)) &&
        (!labOnly || s.category === 'Laboratory')
      )
    })

    return [...list].sort((a, b) => {
      if (sort === 'az') return a.title.localeCompare(b.title)
      if (sort === 'category')
        return a.category.localeCompare(b.category) || a.title.localeCompare(b.title)
      return Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title)
    })
  }, [query, category, industry, equipment, method, labOnly, sort])

  const activeFilters =
    (category !== 'All' ? 1 : 0) +
    (industry !== 'All' ? 1 : 0) +
    (equipment !== 'All' ? 1 : 0) +
    (method !== 'All' ? 1 : 0) +
    (labOnly ? 1 : 0) +
    (query.trim() ? 1 : 0)

  const reset = () => {
    setQuery('')
    setCategory('All')
    setIndustry('All')
    setEquipment('All')
    setMethod('All')
    setLabOnly(false)
    setSort('featured')
    setParams({})
  }

  const featured = services.filter((s) => s.featured).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow="Our expertise"
        title="Inspection Services"
        text="Search the full technical library by category, equipment, industry or method. Every service page states the scope, the standards applied and what you receive."
        image="/images/service-crane.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Inspection Services' }]}
      />

      <div className="filters">
        <div className="container">
          <button
            type="button"
            className="filters__toggle"
            aria-expanded={filtersOpen}
            aria-controls="service-filters"
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <span>
              <Icon name="search" size={15} />
              Filters
              {activeFilters > 0 && <span className="filters__count">{activeFilters}</span>}
            </span>
            <Icon name={filtersOpen ? 'close' : 'chevronRight'} size={14} />
          </button>

          <div
            id="service-filters"
            className={`filters__body ${filtersOpen ? 'is-open' : ''}`.trim()}
          >
            <div className="filters__row">
              <div className="filter-field filter-field--search">
                <label htmlFor="service-search">Search services</label>
                <input
                  id="service-search"
                  className="input"
                  type="search"
                  placeholder="Boiler, crane, ISO 9712, thermography…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="filter-field">
                <label htmlFor="filter-category">Category</label>
                <select
                  id="filter-category"
                  className="select"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    setParams(e.target.value === 'All' ? {} : { category: e.target.value })
                  }}
                >
                  <option value="All">All categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-field">
                <label htmlFor="filter-equipment">Equipment</label>
                <select
                  id="filter-equipment"
                  className="select"
                  value={equipment}
                  onChange={(e) => setEquipment(e.target.value)}
                >
                  <option value="All">All equipment</option>
                  {equipmentTypes.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-field">
                <label htmlFor="filter-industry">Industry</label>
                <select
                  id="filter-industry"
                  className="select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option value="All">All industries</option>
                  {industries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-field">
                <label htmlFor="filter-method">Method</label>
                <select
                  id="filter-method"
                  className="select"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                >
                  <option value="All">All methods</option>
                  {methods.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <label className={`filter-toggle ${labOnly ? 'is-on' : ''}`.trim()}>
                <input
                  type="checkbox"
                  checked={labOnly}
                  onChange={(e) => setLabOnly(e.target.checked)}
                />
                Laboratory only
              </label>
            </div>
          </div>

          <div className="filters__meta">
            <span>
              <strong>{filtered.length}</strong> {filtered.length === 1 ? 'service' : 'services'}
              {activeFilters > 0 ? ' matching your filters' : ' available'}
            </span>
            <div className="filters__meta-actions">
              <label className="filters__sort" htmlFor="filter-sort">
                Sort
                <select
                  id="filter-sort"
                  className="select select--sm"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              {activeFilters > 0 && (
                <button type="button" className="filters__reset" onClick={reset}>
                  Clear all filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {activeFilters === 0 && (
        <section className="section section--tight">
          <div className="container">
            <div className="results-head">
              <div>
                <span className="eyebrow">Featured</span>
                <h2 style={{ marginTop: 14 }}>Where most instructions start</h2>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--muted)' }}>
                Drag, swipe or use the arrows
              </p>
            </div>
            <Carousel label="Featured inspection services">
              {featured.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </Carousel>
          </div>
        </section>
      )}

      <section className="section section--tight">
        <div className="container">
          {filtered.length > 0 ? (
            <div className="service-grid">
              {filtered.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No services match this combination</h3>
              <p>
                Try a broader search term, or clear the filters to see the full library of
                inspection disciplines.
              </p>
              <button type="button" className="btn btn--outline" onClick={reset}>
                Clear filters
                <Icon name="close" size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure which service you need?"
        title="Describe the asset. We will scope the method."
        text="Send us the equipment type, the standard and the deadline — we will recommend the appropriate inspection scope."
        image="/images/service-cargo.jpg"
      />
    </>
  )
}
