import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import { trainingCourses } from '../data/content'

const formats = [
  {
    title: 'On site',
    text: 'Delivered at your facility using your own equipment, so participants practise on the assets they inspect.',
  },
  {
    title: 'Online live',
    text: 'Instructor-led sessions for foundation and report-writing modules, with recorded access for 30 days.',
  },
  {
    title: 'Bespoke programme',
    text: 'A syllabus built around your standards, asset register and audit findings, delivered over an agreed schedule.',
  },
]

export default function Training() {
  return (
    <>
      <PageHero
        eyebrow="Technical training"
        title="Training by the people who inspect"
        text="Practical programmes for inspection, lifting, electrical safety and reporting — taught by surveyors who apply these standards on site every week."
        image="/images/about-portrait.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Training' }]}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Programmes</span>
            <h2>Competence you can audit.</h2>
            <p className="lead">
              Courses combine the applicable standard, the practical technique and the
              documentary evidence an auditor will ask for. Participants leave with a
              certificate of attendance and a record of assessed competence.
            </p>
            <div className="about-meta">
              <div>
                <div className="about-meta__value">1,900+</div>
                <div className="about-meta__label">Engineers trained</div>
              </div>
              <div>
                <div className="about-meta__value">14</div>
                <div className="about-meta__label">Course modules</div>
              </div>
              <div>
                <div className="about-meta__value">6</div>
                <div className="about-meta__label">Delivery countries</div>
              </div>
            </div>
            <Link className="btn btn--outline" to="/contact">
              Request the training calendar
              <Icon name="arrowRight" size={15} />
            </Link>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <img
              src="/images/about-main.jpg"
              alt="Engineers examining an industrial component during training"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <SectionHeading
            eyebrow="Course library"
            title="Current programmes"
            text="Scheduled at our training centre, at your facility, or online live. Group sizes are capped to keep practical time meaningful."
          />
          <div className="course-grid">
            {trainingCourses.map((course, i) => (
              <Reveal key={course.title} delay={(i % 3) * 80}>
                <article className="course-card">
                  <div className="course-card__meta">
                    <span className="badge badge--gold">{course.level}</span>
                    <span className="badge">{course.duration}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.text}</p>
                  <div className="course-card__foot">
                    <span>{course.format}</span>
                    <Icon name="arrowRight" size={16} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Delivery"
            title="Three ways to train your team"
            text="Choose the format that fits your operations and audit timetable."
          />
          <div className="cert-grid" style={{ marginTop: 44 }}>
            {formats.map((format, i) => (
              <Reveal key={format.title} delay={i * 80}>
                <article className="cert-card">
                  <h3>{format.title}</h3>
                  <p style={{ marginTop: 12, fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--muted)' }}>
                    {format.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Training enquiry"
        title="Build a programme around your assets."
        text="Send your team size, the standards you work to and the timeline — we will propose a syllabus and schedule."
        image="/images/lab.jpg"
      />
    </>
  )
}
