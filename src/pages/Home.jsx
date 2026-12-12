import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Carousel from '../components/Carousel'
import ServiceCard from '../components/ServiceCard'
import Testimonials from '../components/Testimonials'
import CtaBand from '../components/CtaBand'
import { services } from '../data/services'
import { heroStats, pillars, whyPoints, processSteps } from '../data/content'

const featured = services.filter((s) => s.featured)

export default function Home() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero__media">
          <img
            src="/images/hero-port.jpg"
            alt="Inspection engineer overlooking a container terminal at dusk"
            fetchPriority="high"
          />
        </div>
        <div className="hero__veil" />

        <div className="hero__content">
          <span className="eyebrow eyebrow--light eyebrow--center hero__eyebrow">
            Independent inspection · since 2004
          </span>
          <h1>
            Independent Inspection
            <br />
            <span className="accent">&amp; Quality Assurance</span>
          </h1>
          <p className="hero__text">
            Reliable inspection, testing and technical assessment services for industrial
            equipment, cargo and international trade. Protecting quality, safety and
            confidence at every stage.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--gold" to="/contact">
              Request an Inspection
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link className="btn btn--ghost" to="/services">
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="hero__stats">
          <div className="container">
            <div className="hero__stats-inner">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="hero-stat__value">{stat.value}</div>
                  <div className="hero-stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="section">
        <div className="container about-grid">
          <Reveal className="about-copy">
            <span className="eyebrow">About us</span>
            <h2>Who We Are</h2>
            <p className="lead">
              ASTACO is an independent inspection and technical services company providing
              professional inspection, testing, laboratory and quality assurance solutions.
              We help businesses ensure the quality, safety and compliance of their products,
              equipment and industrial operations through reliable technical expertise and
              professional inspection services.
            </p>
            <Link className="btn btn--outline" to="/about">
              Learn More
              <Icon name="arrowRight" size={15} />
            </Link>
            <div className="about-meta">
              <div>
                <div className="about-meta__value">20+</div>
                <div className="about-meta__label">Years of practice</div>
              </div>
              <div>
                <div className="about-meta__value">38</div>
                <div className="about-meta__label">Countries served</div>
              </div>
              <div>
                <div className="about-meta__value">12.4k</div>
                <div className="about-meta__label">Certificates issued</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="about-visual" delay={120}>
            <figure className="about-visual__main">
              <img
                src="/images/about-main.jpg"
                alt="Inspector measuring a machined steel component"
                loading="lazy"
              />
            </figure>
            <figure className="about-visual__secondary">
              <img
                src="/images/about-portrait.jpg"
                alt="ASTACO surveyor in a steel industrial facility"
                loading="lazy"
              />
            </figure>
            <span className="about-visual__badge">
              <Icon name="shield" size={13} />
              ISO/IEC 17020 accredited
            </span>
            <Link className="about-visual__arrow" to="/about" aria-label="More about ASTACO">
              <Icon name="arrowUpRight" size={24} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Pillars ---------------- */}
      <section className="section section--warm">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Three disciplines. One standard."
            text="Inspection, technical assessment and laboratory analysis operate as one system, so a finding in the field is verified in the laboratory and certified without gaps."
          />
          <div className="pillars">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 90}>
                <Link
                  to={`/services?category=${encodeURIComponent(
                    pillar.title === 'Cargo & Trade'
                      ? 'Cargo & Trade'
                      : pillar.title === 'Industrial Assets'
                        ? 'Industrial Equipment'
                        : 'Laboratory'
                  )}`}
                  className={`pillar ${pillar.featured ? 'pillar--featured' : ''}`.trim()}
                >
                  <span className="pillar__icon">
                    <Icon name={pillar.icon} size={22} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                  <div className="pillar__points">
                    {pillar.points.map((point) => (
                      <span key={point}>{point}</span>
                    ))}
                  </div>
                  <span className="pillar__link">
                    View services
                    <Icon name="arrowRight" size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Featured services ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our expertise"
            title="Featured Inspection Services"
            text="Ten technical disciplines delivered by qualified surveyors, with the methods and standards your contracts require."
          />
          <Carousel label="Featured inspection services" hint>
            {featured.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </Carousel>
          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <Link className="btn btn--outline" to="/services">
              View all inspection services
              <Icon name="arrowRight" size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- Why ASTACO ---------------- */}
      <section className="section why">
        <div className="container why-grid">
          <Reveal>
            <span className="eyebrow eyebrow--light">Why ASTACO</span>
            <h2>Certainty, engineered.</h2>
            <p className="lead">
              Inspection only has value if the finding is independent, traceable and
              defensible. That is the discipline we have built the company around.
            </p>
            <div className="why-list">
              {whyPoints.map((point) => (
                <div className="why-item" key={point.title}>
                  <span className="why-item__icon">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="why-visual" delay={140}>
            <img
              src="/images/service-crane.jpg"
              alt="Container cranes at a terminal during twilight"
              loading="lazy"
            />
            <div className="why-visual__card">
              <div className="why-visual__value">98.6%</div>
              <div className="why-visual__label">
                Certificates accepted without query by insurers and buyers
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Laboratory split ---------------- */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img
              src="/images/lab.jpg"
              alt="Technician performing a stress test on a steel valve"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Laboratory</span>
            <h2>Evidence, measured.</h2>
            <p className="lead">
              Field findings are verified in our accredited laboratory. Mechanical,
              chemical and metallurgical testing is performed with traceable instruments and
              interpreted by materials engineers.
            </p>
            <ul className="split__list">
              <li>
                <Icon name="check" size={16} />
                Tensile, impact and hardness testing to ISO and ASTM methods
              </li>
              <li>
                <Icon name="check" size={16} />
                Hydrostatic proof testing of cylinders, valves and pressure components
              </li>
              <li>
                <Icon name="check" size={16} />
                Failure analysis with root-cause conclusions, not just results
              </li>
            </ul>
            <Link className="btn btn--outline" to="/laboratory">
              Visit the laboratory
              <Icon name="arrowRight" size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="section section--warm">
        <div className="container">
          <SectionHeading
            eyebrow="Client confidence"
            title="What our clients say"
            text="Insurers, traders and plant operators rely on ASTACO when the finding has to hold."
          />
          <Testimonials />
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="From instruction to certificate"
            text="A short, disciplined process with a named surveyor and a fixed fee agreed before attendance."
          />
          <div className="process">
            {processSteps.map((step) => (
              <div className="process__step" key={step.step}>
                <div className="process__num">{step.step}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
