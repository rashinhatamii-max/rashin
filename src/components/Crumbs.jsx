import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export default function Crumbs({ items = [] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <Fragment key={`${item.label}-${i}`}>
          {i > 0 && <span className="crumbs__sep">/</span>}
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span className="crumbs__current">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
