import { ClipboardList, Coffee, MessagesSquare, ScanLine } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { journey, photos, technology } from '../data/site.js'
import './FirstVisit.css'

const ICONS = { welcome: Coffee, scan: ScanLine, consult: MessagesSquare, plan: ClipboardList }
const TOTAL = journey.reduce((n, s) => n + s.minutes, 0)

/* "Your first visit" as a proportional timeline, followed by the technology bento. */
export default function FirstVisit() {
  return (
    <section id="first-visit" className="section visit-flow" aria-labelledby="flow-title">
      <div className="container">
        <div className="flow__head">
          <div className="section-head section-head--left">
            <Reveal as="p" className="eyebrow">
              Your first visit
            </Reveal>
            <Reveal as="h2" id="flow-title" className="h2" delay={0.05}>
              {TOTAL} minutes. <em>Zero surprises.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="lead" delay={0.1}>
            We book twice as long as most clinics for a first visit, so nothing is rushed and every question gets answered.
          </Reveal>
        </div>

        {/* Bar segments sized by minutes */}
        <Reveal className="flow__bar" aria-hidden="true" y={10}>
          {journey.map((s) => (
            <span key={s.id} style={{ flexGrow: s.minutes }} />
          ))}
        </Reveal>

        <ol className="flow__steps">
          {journey.map((s, i) => {
            const Icon = ICONS[s.id]
            return (
              <Reveal as="li" key={s.id} className="flow__step" delay={i * 0.07}>
                <div className="flow__step-top">
                  <span className="flow__icon">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="flow__min">{s.minutes} min</span>
                </div>
                <h3 className="flow__title">
                  <span>0{i + 1}</span> {s.title}
                </h3>
                <p>{s.text}</p>
              </Reveal>
            )
          })}
        </ol>

        <div className="tech">
          <Reveal className="tech__lead">
            <SmartImage id={photos.room} alt="A calm, light-filled ALBA treatment room" sizes="(max-width: 960px) 100vw, 40vw" />
            <div className="tech__lead-copy">
              <h3 className="h3">
                A clinic designed to <em>lower your heart rate.</em>
              </h3>
              <p>Ceiling screens, noise-cancelling headphones and weighted blankets — on request, at no cost.</p>
            </div>
          </Reveal>
          {technology.map((t, i) => (
            <Reveal key={t.id} className="tech__tile" delay={0.06 * (i + 1)}>
              <SmartImage id={t.photo} alt="" sizes="(max-width: 960px) 50vw, 20vw" className="tech__photo" />
              <div className="tech__body">
                <p className="tech__stat">
                  {t.stat}
                  <small>{t.statLabel}</small>
                </p>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
