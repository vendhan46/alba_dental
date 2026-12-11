import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Minus, Plus } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import TreatmentIcon from './ui/TreatmentIcon.jsx'
import { treatments } from '../data/site.js'
import { formatINR } from '../lib/format.js'
import './CostEstimator.css'

const EASE = [0.22, 1, 0.36, 1]

/* Treatments offered in the estimator; perUnit items get a quantity stepper. */
const ITEMS = [
  { id: 'checkup' },
  { id: 'filling', perUnit: 'tooth' },
  { id: 'rct', perUnit: 'tooth' },
  { id: 'whitening' },
  { id: 'veneers', perUnit: 'tooth' },
  { id: 'aligners' },
  { id: 'implant', perUnit: 'implant' },
].map((item) => ({ ...item, ...treatments.find((t) => t.id === item.id) }))

const PAYMENT = [
  { id: 'full', label: 'Pay in full', note: '5% off' },
  { id: 3, label: '3 months' },
  { id: 6, label: '6 months' },
  { id: 12, label: '12 months' },
]

const EMI_MIN = 15000

function AnimatedAmount({ value }) {
  return (
    <span className="est__amount">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '40%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-40%', opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {formatINR(value)}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function CostEstimator({ onBook }) {
  const [qty, setQty] = useState({ checkup: 1, filling: 2, whitening: 1 })
  const [payment, setPayment] = useState('full')

  const subtotal = useMemo(() => ITEMS.reduce((n, item) => n + (qty[item.id] ?? 0) * item.price, 0), [qty])
  const emiAllowed = subtotal >= EMI_MIN
  const mode = !emiAllowed && payment !== 'full' ? 'full' : payment
  const total = mode === 'full' ? subtotal * 0.95 : subtotal
  const monthly = mode === 'full' ? null : Math.ceil(subtotal / mode)
  const selected = ITEMS.filter((i) => qty[i.id])

  const toggle = (id) => setQty((q) => ({ ...q, [id]: q[id] ? 0 : 1 }))
  const step = (id, delta) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(8, (q[id] ?? 0) + delta)) }))

  return (
    <section id="cost" className="section est" aria-labelledby="est-title">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Pricing & EMI
          </Reveal>
          <Reveal as="h2" id="est-title" className="h2" delay={0.05}>
            Know the cost <em>before you sit down.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Pick what you think you need for a ballpark estimate. Consultation and digital X-rays are included with any
            treatment plan.
          </Reveal>
        </div>

        <div className="est__grid">
          <Reveal as="ul" className="est__list" aria-label="Treatments">
            {ITEMS.map((item) => {
              const count = qty[item.id] ?? 0
              const on = count > 0
              return (
                <li key={item.id} className={`est__item ${on ? 'is-on' : ''}`}>
                  <button type="button" className="est__check" role="checkbox" aria-checked={on} onClick={() => toggle(item.id)}>
                    <span className="est__box" aria-hidden="true">
                      {on && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="est__icon" aria-hidden="true">
                      <TreatmentIcon name={item.icon} size={20} />
                    </span>
                    <span className="est__name">
                      {item.name}
                      <small>
                        {formatINR(item.price)}
                        {item.perUnit ? ` per ${item.perUnit}` : ''}
                      </small>
                    </span>
                  </button>
                  {item.perUnit && on && (
                    <div className="est__stepper" role="group" aria-label={`Number of ${item.perUnit}s for ${item.name}`}>
                      <button type="button" onClick={() => step(item.id, -1)} aria-label="Fewer">
                        <Minus size={15} />
                      </button>
                      <output aria-live="polite">{count}</output>
                      <button type="button" onClick={() => step(item.id, 1)} aria-label="More" disabled={count >= 8}>
                        <Plus size={15} />
                      </button>
                    </div>
                  )}
                  <span className="est__line">{on ? formatINR(item.price * count) : '—'}</span>
                </li>
              )
            })}
          </Reveal>

          <Reveal className="est__summary" delay={0.1}>
            <p className="est__label">Estimated total</p>
            <AnimatedAmount value={total} />
            {mode === 'full' ? (
              <p className="est__sub">
                {subtotal > 0 ? (
                  <>
                    <s>{formatINR(subtotal)}</s> · you save {formatINR(subtotal - total)}
                  </>
                ) : (
                  'Select a treatment to see an estimate'
                )}
              </p>
            ) : (
              <p className="est__sub">
                <strong>{formatINR(monthly)}</strong> / month for {mode} months · 0% interest
              </p>
            )}

            <fieldset className="est__pay">
              <legend>How would you like to pay?</legend>
              <div role="radiogroup" aria-label="Payment option" className="est__pay-options">
                {PAYMENT.map((p) => {
                  const disabled = p.id !== 'full' && !emiAllowed
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={mode === p.id}
                      disabled={disabled}
                      className="est__pay-btn"
                      onClick={() => setPayment(p.id)}
                    >
                      {p.label}
                      {p.note && <small>{p.note}</small>}
                    </button>
                  )
                })}
              </div>
              {!emiAllowed && subtotal > 0 && <p className="est__hint">0% EMI unlocks on plans above {formatINR(EMI_MIN)}.</p>}
            </fieldset>

            <ul className="est__includes">
              <li>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" /> Consultation & digital X-rays included
              </li>
              <li>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" /> Exact written quote before treatment
              </li>
            </ul>

            <button type="button" className="btn btn--primary btn--block" disabled={!selected.length} onClick={() => onBook({ treatment: selected[0]?.id })}>
              Book a consultation
              <ArrowRight size={18} strokeWidth={2} />
            </button>
            <p className="est__fine">Estimates only. Prices include GST; your dentist confirms the final plan.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
