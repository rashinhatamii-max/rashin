import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import { certifications, certificateGroups } from '../data/content'

export default function Certificates() {
  return (
    <>
      <PageHero
        eyebrow="Certificates & accreditation"
        title="Documentation that stands up"
        text="Every ASTACO certificate carries the method, measurements and evidence behind the conclusion — and is traceable to the surveyor who signed it."
        image="/images/service-electrical.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Certificates' }]}
      />

      <section className="section section--tight">
        <div className="container">
          <div className="accreditation-strip">
            {certifications.map((c) => (
              <div className="accreditation" key={c.code}>
                <div className="accreditation__code">{c.code}</div>
                <div className="accreditation__label">{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            eyebrow="Certificate library"
            title="What we issue"
            text="Grouped by purpose, each certificate states scope, standard, findings and validity."
          />
          <div className="cert-grid" style={{ marginTop: 44 }}>
            {certificateGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 90}>
                <article className="cert-card">
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container split split--reverse">
          <Reveal className="split__media">
            <img
              src="/images/about-portrait.jpg"
              alt="ASTACO surveyor reviewing inspection documentation"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Verification</span>
            <h2>How to verify a certificate</h2>
            <p className="lead">
              Third parties can verify any certificate we issue against the original
              inspection record.
            </p>
            <ul className="split__list">
              <li>
                <Icon name="check" size={16} />
                Each certificate carries a unique reference and the surveyor's registration
                number.
              </li>
              <li>
                <Icon name="check" size={16} />
                Reference the number in writing to our documentation desk; we confirm scope,
                date and validity.
              </li>
              <li>
                <Icon name="check" size={16} />
                Photographic annexes and measurement data are retained for a minimum of five
                years.
              </li>
            </ul>
            <Link className="btn btn--outline" to="/contact">
              Verify a certificate
              <Icon name="arrowRight" size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Compliance"
        title="Need a certificate for a specific standard?"
        text="Tell us the standard the buyer, insurer or authority requires and we will confirm the applicable inspection scope."
        image="/images/about-main.jpg"
      />
    </>
  )
}
