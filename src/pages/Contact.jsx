import { useState } from 'react'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { contactDetails, offices } from '../data/content'
import { services } from '../data/services'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to an inspection engineer"
        text="Tell us what needs verifying. We will confirm scope, method and availability within one business day."
        image="/images/service-cargo.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <span className="eyebrow">Request an inspection</span>
            <h2 style={{ marginTop: 18 }}>Send the details</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              The more specific the asset and standard, the faster we can price the work.
              Urgent attendance can be arranged outside standard hours.
            </p>

            <form className="form-grid" style={{ marginTop: 34 }} onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" className="input" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" className="input" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" className="input" autoComplete="tel" />
              </div>
              <div className="field field--full">
                <label htmlFor="service">Inspection service</label>
                <select id="service" name="service" className="select" defaultValue="">
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                  <option value="other">Other / not sure</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="message">Asset details &amp; requirement</label>
                <textarea
                  id="message"
                  name="message"
                  className="textarea"
                  required
                  placeholder="Equipment type, location, standard to be applied, required date…"
                />
              </div>
              <div className="field--full">
                <button className="btn btn--gold" type="submit">
                  Send request
                  <Icon name="arrowRight" size={15} />
                </button>
                <p className="form-note">
                  We reply within one business day. Your details are used only to respond to
                  this enquiry.
                </p>
              </div>
            </form>

            {sent && (
              <div className="form-success" role="status">
                <Icon name="check" size={18} />
                <div>
                  <strong>Request received.</strong> An inspection engineer will reply within
                  one business day. For urgent attendance, call {contactDetails.phone}.
                </div>
              </div>
            )}
          </Reveal>

          <Reveal className="contact-aside" delay={120}>
            <div className="contact-card">
              <span className="contact-card__label">Inspection desk</span>
              <a className="contact-card__value" href={contactDetails.phoneHref}>
                {contactDetails.phone}
              </a>
              <a className="contact-card__value" href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
              <p>{contactDetails.hours}</p>
            </div>

            <div className="contact-card">
              <span className="contact-card__label">Offices</span>
              <div className="office-list">
                {offices.map((office) => (
                  <div className="office" key={office.city}>
                    <h4>{office.city}</h4>
                    <div className="office__role">{office.role}</div>
                    <p>{office.address}</p>
                    <p>{office.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Urgent attendance"
        title="Incident or discharge happening now?"
        text="Call the inspection desk directly. We mobilise surveyors at major ports and industrial hubs within 24 hours."
        image="/images/hero-port.jpg"
      />
    </>
  )
}
