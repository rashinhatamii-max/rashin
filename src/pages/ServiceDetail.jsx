import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import { getService, services } from '../data/services'
import { contactDetails } from '../data/content'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) return <NotFound />

  const related = services
    .filter((s) => s.slug !== service.slug)
    .sort((a, b) => {
      const score = (s) => (s.category === service.category ? 1 : 0)
      return score(b) - score(a)
    })
    .slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        text={service.summary}
        image={service.image}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Inspection Services', to: '/services' },
          { label: service.title },
        ]}
      />

      <section className="section">
        <div className="container detail-layout">
          <aside className="detail-aside">
            <div className="detail-panel">
              <span className="detail-panel__label">Book this inspection</span>
              <div className="detail-panel__title">
                Scope, method and fee confirmed in writing
              </div>
              <Link className="btn btn--gold btn--block" to="/contact">
                Request an Inspection
                <Icon name="arrowRight" size={15} />
              </Link>
              <a className="detail-panel__phone" href={contactDetails.phoneHref}>
                <Icon name="phone" size={15} />
                {contactDetails.phone}
              </a>

              <div className="detail-panel__divider" />

              <ul className="detail-panel__list">
                <li>
                  Category <strong>{service.category}</strong>
                </li>
                <li>
                  Turnaround <strong>{service.turnaround}</strong>
                </li>
                <li>
                  Methods <strong>{service.methods.length}</strong>
                </li>
                <li>
                  Standards <strong>{service.standards.length}</strong>
                </li>
              </ul>

              <div className="detail-panel__divider" />

              <div className="detail-panel__label" style={{ marginBottom: 12 }}>
                Key standards
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {service.standards.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="detail-section">
              <span className="eyebrow">Overview</span>
              <h2 style={{ marginTop: 16 }}>What this inspection covers</h2>
              <p>{service.intro}</p>
            </div>

            <div className="detail-section">
              <h2>Scope of inspection</h2>
              <ul className="detail-list">
                {service.scope.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-section">
              <h2>Standards &amp; methods</h2>
              <div className="spec-columns">
                <div className="spec-block">
                  <h4>Reference standards</h4>
                  <ul>
                    {service.standards.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="spec-block">
                  <h4>Inspection methods</h4>
                  <ul>
                    {service.methods.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2>Equipment &amp; industries</h2>
              <div className="spec-columns">
                <div className="spec-block">
                  <h4>Equipment inspected</h4>
                  <ul>
                    {service.equipment.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </div>
                <div className="spec-block">
                  <h4>Industries served</h4>
                  <ul>
                    {service.industries.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2>Reporting</h2>
              <p>{service.report}</p>
              <p>
                Typical turnaround for this service is <strong>{service.turnaround}</strong>.
                Urgent attendance can be arranged outside standard hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="results-head">
            <div>
              <span className="eyebrow">Related</span>
              <h2 style={{ marginTop: 14 }}>Other inspections you may need</h2>
            </div>
            <Link className="link-arrow" to="/services">
              All services
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>
          <div className="related-grid">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title={`Need ${service.title.toLowerCase()}?`}
        text="Send the asset details and we will confirm scope, method and availability within one business day."
        image={service.image}
      />
    </>
  )
}
