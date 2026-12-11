import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Star } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import { categories, rating, reviews } from '../data/site.js'
import './Reviews.css'

const EASE = [0.22, 1, 0.36, 1]
const FILTERS = [{ id: 'all', label: 'All' }, ...categories]

function Stars({ size = 16 }) {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

export default function Reviews() {
  const [filter, setFilter] = useState('all')
  const list = reviews.filter((r) => filter === 'all' || r.category === filter)

  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-title">
      <div className="container reviews__inner">
        <div className="reviews__aside">
          <Reveal as="p" className="eyebrow">
            Patient reviews
          </Reveal>
          <Reveal as="h2" id="reviews-title" className="h2" delay={0.05}>
            Words from <em>the chair.</em>
          </Reveal>

          <Reveal className="score" delay={0.1}>
            <div className="score__top">
              <span className="score__value">{rating.score}</span>
              <span>
                <Stars size={18} />
                <small>{rating.count.toLocaleString('en-IN')} Google reviews</small>
              </span>
            </div>
            <ul className="score__bars" aria-label="Rating distribution">
              {rating.distribution.map((pct, i) => (
                <li key={i}>
                  <span>{5 - i}★</span>
                  <span className="score__track">
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: pct / 100 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.08 }}
                    />
                  </span>
                  <span className="score__pct">{pct}%</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="reviews__main">
          <div className="reviews__filters" role="group" aria-label="Filter reviews by treatment">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>

          <ul className="reviews__grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((r, i) => (
                <motion.li
                  key={r.id}
                  layout
                  className="review"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.04 }}
                >
                  <div className="review__top">
                    <Stars />
                    <span className="review__tag">{r.treatment}</span>
                  </div>
                  <blockquote>“{r.text}”</blockquote>
                  <footer>
                    <span className="review__avatar" aria-hidden="true">
                      {r.name[0]}
                    </span>
                    <span>
                      <strong>
                        {r.name}
                        <BadgeCheck size={15} aria-label="Verified patient" />
                      </strong>
                      <small>{r.when}</small>
                    </span>
                  </footer>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {list.length === 0 && <p className="reviews__empty">No reviews in this category yet.</p>}
        </div>
      </div>
    </section>
  )
}
