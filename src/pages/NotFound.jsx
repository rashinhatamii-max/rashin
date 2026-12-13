import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <section className="notfound">
      <div>
        <span className="eyebrow">404 · Coordinate not found</span>
        <h1>This page is outside the survey area.</h1>
        <p>
          The route you requested does not exist. Return to the home page or browse the
          inspection service library.
        </p>
        <Link className="btn btn--outline" to="/">
          Back to home
          <Icon name="arrowRight" size={15} />
        </Link>
      </div>
    </section>
  )
}
