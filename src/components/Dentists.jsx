import { CalendarPlus, Languages } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { dentists } from '../data/site.js'
import './Dentists.css'

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function Dentists({ onBook }) {
  return (
    <section id="dentists" className="section dentists" aria-labelledby="dentists-title">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Our dentists
          </Reveal>
          <Reveal as="h2" id="dentists-title" className="h2" delay={0.05}>
            Specialists who <em>take their time.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Each dentist holds a master’s degree in their speciality. You’ll see the same dentist at every visit.
          </Reveal>
        </div>

        <ul className="dentists__grid">
          {dentists.map((d, i) => (
            <Reveal as="li" key={d.id} className="dentist" delay={i * 0.06}>
              <div className="dentist__photo">
                <SmartImage id={d.photo} alt={`Portrait of ${d.name}`} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <span className="dentist__years">
                  <strong>{d.years}</strong> yrs
                </span>
              </div>
              <div className="dentist__body">
                <p className="dentist__role">{d.role}</p>
                <h3 className="dentist__name">{d.name}</h3>
                <p className="dentist__quals">{d.quals}</p>
                <ul className="dentist__focus">
                  {d.focus.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="dentist__langs">
                  <Languages size={15} aria-hidden="true" />
                  {d.languages.join(' · ')}
                </p>
                <div className="dentist__days" aria-label={`Works ${d.days.length} days a week`}>
                  {DAY_LETTERS.map((l, day) => (
                    <span key={day} className={d.days.includes(day) ? 'is-on' : ''} aria-hidden="true">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <button type="button" className="dentist__book" onClick={() => onBook({ dentist: d.id })}>
                <CalendarPlus size={17} strokeWidth={2} aria-hidden="true" />
                Book with {d.name.split(' ')[1]}
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
