import { Link } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { navLinks, contactDetails, certifications, offices } from '../data/content'
import { services } from '../data/services'

const serviceLinks = services.slice(0, 5)
const companyLinks = navLinks.filter((l) => l.to !== '/services')

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="ASTACO home">
              <Logo className="brand__mark" />
              <span className="brand__text">
                <span className="brand__name">ASTACO</span>
                <span className="brand__sub">Inspection &amp; Assurance</span>
              </span>
            </Link>
            <p>
              Independent inspection, testing and technical services for industrial
              equipment, cargo and international trade.
            </p>
            <div className="footer-cert">
              {certifications.map((c) => (
                <span key={c.code}>{c.code}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-title">Services</h2>
            <div className="footer-links">
              {serviceLinks.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              ))}
              <Link to="/services">All inspection services</Link>
            </div>
          </div>

          <div>
            <h2 className="footer-title">Company</h2>
            <div className="footer-links">
              {companyLinks.map((l) => (
                <Link key={l.to} to={l.to}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-title">Contact</h2>
            <div className="footer-contact">
              <a className="footer-contact__row" href={contactDetails.phoneHref}>
                <Icon name="phone" size={16} />
                {contactDetails.phone}
              </a>
              <a className="footer-contact__row" href={`mailto:${contactDetails.email}`}>
                <Icon name="mail" size={16} />
                {contactDetails.email}
              </a>
              <span className="footer-contact__row">
                <Icon name="pin" size={16} />
                {offices[0].address}
              </span>
              <span className="footer-contact__row">
                <Icon name="clock" size={16} />
                {contactDetails.hours}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ASTACO Inspection &amp; Assurance B.V. All rights reserved.</span>
          <div className="footer-bottom__links">
            <a href="#top">Back to top</a>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Impartiality policy</span>
          </div>
        </div>

        <p className="footer-credit">
          Container terminal photograph: Trougnouf, CC BY 4.0, via Wikimedia Commons.
        </p>
      </div>
    </footer>
  )
}
