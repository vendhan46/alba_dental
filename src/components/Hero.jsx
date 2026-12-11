import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck2, HeartHandshake, Phone, Star } from 'lucide-react'
import SmartImage from './ui/SmartImage.jsx'
import { contact, dentists, photos, rating } from '../data/site.js'
import { nextAvailable } from '../lib/slots.js'
import { formatHour } from '../lib/format.js'
import { photoUrl } from './ui/SmartImage.jsx'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

function dayLabel(date) {
  const today = new Date()
  const diff = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date(today).setHours(0, 0, 0, 0)) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return date.toLocaleDateString('en-IN', { weekday: 'long' })
}

export default function Hero({ onBook }) {
  const next = useMemo(() => nextAvailable(), [])
  const lines = ['Dentistry that', <span key="f">feels <em>unhurried.</em></span>]

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            Adyar, Chennai · Open 7 days
          </motion.p>

          <h1 id="hero-title" className="display">
            {lines.map((line, i) => (
              <span key={i} className="line-mask">
                <motion.span
                  className="line-mask__inner"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}>
            Gentle, modern dental care with longer appointments, exact prices in writing and dentists who explain before
            they treat. Book online in under a minute.
          </motion.p>

          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}>
            <button type="button" className="btn btn--primary" onClick={() => onBook()}>
              Book an appointment
              <ArrowRight size={18} strokeWidth={2} />
            </button>
            <a href={contact.phoneHref} className="btn btn--soft">
              <Phone size={17} strokeWidth={2} />
              {contact.phone}
            </a>
          </motion.div>

          <motion.ul className="hero__trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
            <li>
              <span className="hero__avatars" aria-hidden="true">
                {dentists.map((d) => (
                  <img key={d.id} src={photoUrl(d.photo, 96)} alt="" width="36" height="36" loading="lazy" />
                ))}
              </span>
              <span>
                <strong>4 specialist dentists</strong>
                <small>avg. 10+ years’ experience</small>
              </span>
            </li>
            <li>
              <span className="hero__stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span>
                <strong>{rating.score} on Google</strong>
                <small>{rating.count.toLocaleString('en-IN')} reviews</small>
              </span>
            </li>
          </motion.ul>
        </div>

        <div className="hero__visual">
          <motion.div
            className="hero__photo"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          >
            <SmartImage id={photos.hero} alt="A smiling patient after her appointment" sizes="(max-width: 960px) 100vw, 45vw" priority />
          </motion.div>

          <motion.div
            className="hero__arch"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
          >
            <SmartImage id={photos.clinic} alt="The bright ALBA treatment room" sizes="200px" />
          </motion.div>

          {next && (
            <motion.button
              type="button"
              className="float-card float-card--slot"
              onClick={() => onBook()}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
            >
              <span className="float-card__icon">
                <CalendarCheck2 size={20} strokeWidth={1.75} />
              </span>
              <span>
                <small>Next available</small>
                <strong>
                  {dayLabel(next.date)}, {formatHour(next.hour)}
                </strong>
              </span>
              <ArrowRight size={16} className="float-card__go" />
            </motion.button>
          )}

          <motion.div
            className="float-card float-card--comfort"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
          >
            <span className="float-card__icon float-card__icon--coral">
              <HeartHandshake size={20} strokeWidth={1.75} />
            </span>
            <span>
              <small>Patient comfort score</small>
              <strong>
                9.6<span>/10</span>
              </strong>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
