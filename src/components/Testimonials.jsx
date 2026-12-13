import Carousel from './Carousel'
import { testimonials } from '../data/content'

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

export default function Testimonials() {
  return (
    <Carousel label="Client testimonials" dots variant="center">
      {testimonials.map((t) => (
        <article className="testimonial" key={t.name}>
          <div className="testimonial__mark" aria-hidden="true">
            &ldquo;
          </div>
          <blockquote>{t.quote}</blockquote>
          <div className="testimonial__person">
            <div className="testimonial__avatar" aria-hidden="true">
              {initials(t.name)}
            </div>
            <div>
              <div className="testimonial__name">{t.name}</div>
              <div className="testimonial__role">
                {t.role} · {t.company}
              </div>
            </div>
          </div>
        </article>
      ))}
    </Carousel>
  )
}
