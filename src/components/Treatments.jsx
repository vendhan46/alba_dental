import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import TreatmentIcon from './ui/TreatmentIcon.jsx'
import { categories, treatments } from '../data/site.js'
import { formatDuration, formatINR } from '../lib/format.js'
import './Treatments.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Treatments({ onBook }) {
  const [category, setCategory] = useState('general')
  const list = treatments.filter((t) => t.category === category)

  const onKey = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const i = categories.findIndex((c) => c.id === category)
    const next = categories[(i + step + categories.length) % categories.length]
    setCategory(next.id)
    document.getElementById(`cat-${next.id}`)?.focus()
  }

  return (
    <section id="treatments" className="section treatments" aria-labelledby="treat-title">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Treatments
          </Reveal>
          <Reveal as="h2" id="treat-title" className="h2" delay={0.05}>
            Everything your smile needs, <em>under one roof.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Transparent starting prices on every treatment. Your exact quote comes in writing after an examination.
          </Reveal>
        </div>

        <Reveal className="treatments__tabs" role="tablist" aria-label="Treatment categories" y={12}>
          {categories.map((c) => (
            <button
              key={c.id}
              id={`cat-${c.id}`}
              type="button"
              role="tab"
              aria-selected={category === c.id}
              aria-controls="treat-panel"
              tabIndex={category === c.id ? 0 : -1}
              className="treatments__tab"
              onClick={() => setCategory(c.id)}
              onKeyDown={onKey}
            >
              {category === c.id && <motion.span layoutId="cat-pill" className="treatments__tab-pill" transition={{ duration: 0.4, ease: EASE }} />}
              <span className="treatments__tab-label">{c.label}</span>
              <span className="treatments__tab-count">{treatments.filter((t) => t.category === c.id).length}</span>
            </button>
          ))}
        </Reveal>

        <div id="treat-panel" role="tabpanel" aria-labelledby={`cat-${category}`} className="treatments__grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((t, i) => (
              <motion.article
                key={t.id}
                layout
                className="treatment"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE, delay: i * 0.05 }}
              >
                <div className="treatment__top">
                  <span className="treatment__icon">
                    <TreatmentIcon name={t.icon} />
                  </span>
                  <span className="treatment__duration">
                    <Clock size={14} aria-hidden="true" />
                    {formatDuration(t.duration)}
                  </span>
                </div>
                <h3 className="treatment__name">{t.name}</h3>
                <p className="treatment__text">{t.text}</p>
                <div className="treatment__foot">
                  <span className="treatment__price">
                    <small>from</small>
                    {formatINR(t.price)}
                  </span>
                  <button
                    type="button"
                    className="treatment__book"
                    onClick={() => onBook({ treatment: t.id })}
                    aria-label={`Book ${t.name}`}
                  >
                    Book
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
