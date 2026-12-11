import { CalendarClock, ScanLine, ShieldCheck, Wallet } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import { highlights } from '../data/site.js'
import './Highlights.css'

const ICONS = { sterile: ShieldCheck, xray: ScanLine, emi: Wallet, open: CalendarClock }

/* Four reassurance points that answer the questions patients ask before they book. */
export default function Highlights() {
  return (
    <section className="highlights" aria-label="Why patients choose ALBA">
      <div className="container">
        <ul className="highlights__grid">
          {highlights.map((h, i) => {
            const Icon = ICONS[h.id]
            return (
              <Reveal as="li" key={h.id} className="highlight" delay={i * 0.06} y={16}>
                <span className="highlight__icon">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <strong>{h.title}</strong>
                  <small>{h.text}</small>
                </span>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
