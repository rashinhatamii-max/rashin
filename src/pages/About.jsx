import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import { certifications, whyPoints, heroStats } from '../data/content'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About ASTACO"
        title="An independent standard in industrial assurance"
        text="We exist so that quality, safety and compliance claims can be verified by someone with no commercial interest in the answer."
        image="/images/about-main.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2>Technical judgement, without conflict.</h2>
            <p className="lead">
              ASTACO is an independent inspection and technical services company providing
              professional inspection, testing, laboratory and quality assurance solutions.
              We help businesses ensure the quality, safety and compliance of their products,
              equipment and industrial operations through reliable technical expertise and
              professional inspection services.
            </p>
            <p className="lead">
              Our surveyors work at ports, plants, terminals and fabrication yards across 38
              countries. Every instruction is scoped in writing, every finding is recorded
              against a standard, and every certificate carries the evidence behind it.
            </p>
            <div className="about-meta">
              <div>
                <div className="about-meta__value">2004</div>
                <div className="about-meta__label">Founded in Rotterdam</div>
              </div>
              <div>
                <div className="about-meta__value">64</div>
                <div className="about-meta__label">Lead inspectors</div>
              </div>
              <div>
                <div className="about-meta__value">38</div>
                <div className="about-meta__label">Countries covered</div>
              </div>
            </div>
          </Reveal>
          <Reveal className="split__media split__media--tall" delay={120}>
            <img
              src="/images/about-portrait.jpg"
              alt="ASTACO inspection surveyor with clipboard"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <div className="hero__stats-inner" style={{ borderTop: 0, paddingTop: 0 }}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="hero-stat__value">{stat.value}</div>
                <div className="hero-stat__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <SectionHeading
            eyebrow="Our principles"
            title="What independence actually requires"
            text="Four commitments that shape how we accept work, attend sites and write reports."
          />
          <div className="cert-grid">
            {whyPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 80}>
                <article className="cert-card">
                  <h3>{point.title}</h3>
                  <p style={{ marginTop: 10, fontSize: '0.9rem', color: 'var(--muted)' }}>
                    {point.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Accreditation"
            title="Accountable to recognised standards"
            text="Our inspection bodies and laboratories operate under accredited management systems, with instruments calibrated on a fixed cycle."
          />
          <div className="accreditation-strip" style={{ marginTop: 44 }}>
            {certifications.map((c) => (
              <div className="accreditation" key={c.code}>
                <div className="accreditation__code">{c.code}</div>
                <div className="accreditation__label">{c.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36, textAlign: 'center' }}>
            <Link className="btn btn--outline" to="/certificates">
              View certificates &amp; accreditations
              <Icon name="arrowRight" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title="Bring us the question you cannot answer internally."
        text="Scope, method and fee confirmed in writing before any surveyor attends."
      />
    </>
  )
}
