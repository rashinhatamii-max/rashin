import { Link } from 'react-router-dom'
import Icon from './Icon'
import { contactDetails } from '../data/content'

export default function CtaBand({
  eyebrow = 'Start an inspection',
  title = 'Ready to verify what matters?',
  text = 'Tell us the asset, the standard and the deadline. We will confirm scope, method and a fixed fee in writing.',
  image = '/images/hero-port.jpg',
}) {
  return (
    <section className="cta-band">
      <img className="cta-band__bg" src={image} alt="" aria-hidden="true" loading="lazy" />
      <div className="cta-band__veil" />
      <div className="container cta-band__inner">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-band__actions">
          <Link className="btn btn--gold" to="/contact">
            Request an Inspection
            <Icon name="arrowRight" size={15} />
          </Link>
          <Link className="btn btn--ghost" to="/services">
            Browse Services
          </Link>
        </div>
        <a className="cta-band__phone" href={contactDetails.phoneHref}>
          <Icon name="phone" size={15} />
          {contactDetails.phone}
        </a>
      </div>
    </section>
  )
}
