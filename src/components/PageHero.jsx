import Crumbs from './Crumbs'

export default function PageHero({
  eyebrow,
  title,
  text,
  crumbs = [],
  image,
  center = false,
}) {
  return (
    <section className={`page-hero ${center ? 'page-hero--center' : ''}`.trim()}>
      {image && <img className="page-hero__bg" src={image} alt="" aria-hidden="true" />}
      <div className="page-hero__veil" />
      <div className="page-hero__grid" aria-hidden="true" />
      <div className="container page-hero__inner">
        {crumbs.length > 0 && <Crumbs items={crumbs} />}
        {eyebrow && (
          <span className="eyebrow eyebrow--light page-hero__eyebrow">{eyebrow}</span>
        )}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
