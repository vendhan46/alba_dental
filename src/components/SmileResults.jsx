import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import SmartImage from './ui/SmartImage.jsx'
import Reveal from './ui/Reveal.jsx'
import { cases } from '../data/site.js'
import './SmileResults.css'

const EASE = [0.22, 1, 0.36, 1]

/*
  Before / after comparison. A transparent range input sits over the image, so dragging,
  touch and arrow keys all move the divider with native accessibility.
*/
export default function SmileResults() {
  const [caseId, setCaseId] = useState(cases[0].id)
  const [split, setSplit] = useState(50)
  const current = cases.find((c) => c.id === caseId)

  return (
    <section id="results" className="section results" aria-labelledby="results-title">
      <div className="container results__inner">
        <div className="results__copy">
          <Reveal as="p" className="eyebrow results__eyebrow">
            Smile results
          </Reveal>
          <Reveal as="h2" id="results-title" className="h2" delay={0.05}>
            Drag to see the <em>difference.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Every smile is planned digitally first, so you see a preview before treatment begins — and we hold ourselves to it.
          </Reveal>

          <Reveal className="results__cases" role="radiogroup" aria-label="Treatment example" delay={0.15}>
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={caseId === c.id}
                className="results__case"
                onClick={() => {
                  setCaseId(c.id)
                  setSplit(50)
                }}
              >
                {c.label}
              </button>
            ))}
          </Reveal>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              className="results__stats"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <dl>
                {current.stats.map((s) => (
                  <div key={s.label}>
                    <dd>{s.value}</dd>
                    <dt>{s.label}</dt>
                  </div>
                ))}
              </dl>
              <p>{current.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="compare" delay={0.1}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              className="compare__stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ '--split': `${split}%`, '--before-filter': current.before }}
            >
              <SmartImage id={current.photo} alt={`${current.label}: after treatment`} sizes="(max-width: 960px) 100vw, 50vw" className="compare__after" />
              <div className="compare__before" aria-hidden="true">
                <SmartImage id={current.photo} alt="" sizes="(max-width: 960px) 100vw, 50vw" />
              </div>
              <span className="compare__label compare__label--before">Before</span>
              <span className="compare__label compare__label--after">After</span>
              <span className="compare__handle" aria-hidden="true">
                <span>
                  <ChevronsLeftRight size={20} strokeWidth={2} />
                </span>
              </span>
              <input
                className="compare__range"
                type="range"
                min={0}
                max={100}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Before and after divider position"
                aria-valuetext={`${split}% before`}
              />
            </motion.div>
          </AnimatePresence>
          <p className="compare__note">Illustrative simulation for this design sample. Real cases shown with patient consent.</p>
        </Reveal>
      </div>
    </section>
  )
}
