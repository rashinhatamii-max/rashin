import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { navLinks, contactDetails } from '../data/content'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)

  return (
    <>
      <header className={`site-header ${solid || open ? 'is-solid' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="ASTACO home">
            <Logo className="brand__mark" />
            <span className="brand__text">
              <span className="brand__name">ASTACO</span>
              <span className="brand__sub">Inspection &amp; Assurance</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={`nav-link ${isActive(link.to) ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={contactDetails.phoneHref}>
              <Icon name="phone" size={15} />
              Contact Our Experts
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        {navLinks.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            className={`mobile-nav__link ${isActive(link.to) ? 'is-active' : ''}`}
            style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
            tabIndex={open ? 0 : -1}
          >
            {link.label}
            <span>0{i + 1}</span>
          </Link>
        ))}
        <div className="mobile-nav__footer">
          <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          <span>{contactDetails.hours}</span>
        </div>
      </div>
    </>
  )
}
