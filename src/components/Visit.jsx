import { ArrowUpRight, Car, Mail, MapPin, Phone, Siren } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import SmartImage from './ui/SmartImage.jsx'
import { contact, hours, photos } from '../data/site.js'
import { clinicStatus, dayIndex, formatHour } from '../lib/format.js'
import './Visit.css'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function Visit({ onBook }) {
  const today = dayIndex()
  const status = clinicStatus()

  return (
    <section id="visit" className="section visit" aria-labelledby="visit-title">
      <div className="container">
        <Reveal className="emergency">
          <span className="emergency__icon">
            <Siren size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <strong>Toothache or a broken tooth?</strong>
            <p>We keep same-day emergency slots open every day, including Sundays.</p>
          </div>
          <a href={contact.emergencyHref} className="btn btn--coral">
            <Phone size={17} strokeWidth={2} />
            Call {contact.emergency}
          </a>
        </Reveal>

        <div className="visit__grid">
          <Reveal className="visit__info">
            <p className="eyebrow">Visit the studio</p>
            <h2 id="visit-title" className="h2">
              Easy to find, <em>easy to park.</em>
            </h2>

            <ul className="visit__details">
              <li>
                <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {contact.address}
                  <small>{contact.landmark}</small>
                </span>
              </li>
              <li>
                <Car size={20} strokeWidth={1.75} aria-hidden="true" />
                <span>{contact.parking}</span>
              </li>
              <li>
                <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>

            <div className="visit__ctas">
              <button type="button" className="btn btn--primary" onClick={() => onBook()}>
                Book a visit
              </button>
              <a href={contact.map} target="_blank" rel="noreferrer" className="btn btn--soft">
                Get directions
                <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal className="visit__hours card" delay={0.08}>
            <div className="visit__status">
              <span className={`visit__dot ${status.open ? 'is-open' : ''}`} aria-hidden="true" />
              {status.label}
            </div>
            <table>
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {hours.map(([open, close], i) => (
                  <tr key={DAYS[i]} className={i === today ? 'is-today' : ''}>
                    <th scope="row">
                      {DAYS[i]}
                      {i === today && <span>Today</span>}
                    </th>
                    <td>
                      {formatHour(open)} – {formatHour(close)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal className="visit__photo" delay={0.12}>
            <SmartImage id={photos.visit} alt="The ALBA reception and treatment area" sizes="(max-width: 1024px) 100vw, 30vw" />
            {/* Stylised map pin card */}
            <a href={contact.map} target="_blank" rel="noreferrer" className="visit__pin">
              <span className="visit__pin-dot" aria-hidden="true" />
              <span>
                <strong>ALBA Dental Studio</strong>
                <small>Adyar · 2 min from signal</small>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
