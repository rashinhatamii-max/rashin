import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import { labCapabilities, labTests } from '../data/content'

export default function Laboratory() {
  return (
    <>
      <PageHero
        eyebrow="Accredited laboratory"
        title="Industrial Laboratory Testing"
        text="Mechanical, chemical and metallurgical testing with traceable results — and engineers who interpret what those results mean for your asset."
        image="/images/lab.jpg"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Laboratory' }]}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Capability</span>
            <h2>Results you can defend.</h2>
            <p className="lead">
              Our laboratory operates under ISO/IEC 17025. Specimens are logged, tested and
              reported with full traceability, and every certificate states the method,
              instrument and acceptance criteria applied.
            </p>
            <ul className="split__list">
              <li>
                <Icon name="check" size={16} />
                Calibrated instruments with a fixed calibration cycle
              </li>
              <li>
                <Icon name="check" size={16} />
                Sample chain of custody from site attendance to report
              </li>
              <li>
                <Icon name="check" size={16} />
                Engineering interpretation, not raw data alone
              </li>
            </ul>
            <Link className="btn btn--outline" to="/contact">
              Submit a sample
              <Icon name="arrowRight" size={15} />
            </Link>
          </Reveal>
          <Reveal className="split__media" delay={120}>
            <img
              src="/images/about-main.jpg"
              alt="Inspector measuring a precision component"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <SectionHeading
            eyebrow="Disciplines"
            title="Four laboratory capabilities"
            text="From routine material verification to full failure investigation, performed in one facility."
          />
          <div className="cap-grid" style={{ marginTop: 44 }}>
            {labCapabilities.map((cap) => (
              <div className="cap" key={cap.title}>
                <span className="cap__icon">
                  <Icon name={cap.icon} size={20} />
                </span>
                <h3>{cap.title}</h3>
                <p>{cap.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Test library"
            title="Common tests and turnaround"
            text="Indicative turnaround from receipt of sample. Urgent programmes can be scheduled on request."
          />
          <div className="table-wrap" style={{ marginTop: 44 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Standard</th>
                  <th>Specimen</th>
                  <th>Turnaround</th>
                </tr>
              </thead>
              <tbody>
                {labTests.map((row) => (
                  <tr key={row.test}>
                    <td>{row.test}</td>
                    <td className="mono">{row.standard}</td>
                    <td>{row.specimen}</td>
                    <td className="mono">{row.turnaround}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Laboratory instruction"
        title="Send the specimen. We will confirm the method."
        text="Tell us the material, the failure mode and the question you need answered — we will propose the test programme and turnaround."
        image="/images/lab.jpg"
      />
    </>
  )
}
