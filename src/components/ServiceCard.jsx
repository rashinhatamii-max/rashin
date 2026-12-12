import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function ServiceCard({ service }) {
  return (
    <Link to={`/services/${service.slug}`} className="service-card">
      <div className="service-card__media">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className="service-card__cat">{service.category}</span>
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <span className="service-card__cta">
          Explore service
          <Icon name="arrowRight" size={14} />
        </span>
      </div>
    </Link>
  )
}
