import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarCheck2, CalendarPlus, Check, Clock, Sparkles, User, X } from 'lucide-react'
import SmartImage from './ui/SmartImage.jsx'
import TreatmentIcon from './ui/TreatmentIcon.jsx'
import useDialog from '../lib/useDialog.js'
import { categories, contact, dentists, dentistsByCategory, treatments } from '../data/site.js'
import { periodOf, slotsFor, upcomingDays } from '../lib/slots.js'
import { downloadIcs } from '../lib/calendar.js'
import { formatDuration, formatHour, formatINR } from '../lib/format.js'
import './BookingFlow.css'

const EASE = [0.22, 1, 0.36, 1]
const STEPS = ['Treatment', 'Dentist', 'Date & time', 'Your details']
const EMPTY_DETAILS = { name: '', phone: '', email: '', notes: '', newPatient: true }

function validateDetails(d) {
  const errors = {}
  if (d.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^(91)?[6-9]\d{9}$/.test(d.phone.replace(/\D/g, ''))) errors.phone = 'Enter a 10-digit Indian mobile number.'
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.email = 'That email doesn’t look right.'
  return errors
}

function reference() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  return `ALB-${Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')}`
}

export default function BookingFlow({ preset, onClose }) {
  const open = preset !== null
  const { panelRef, initialFocusRef } = useDialog(open, onClose)

  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [treatmentId, setTreatmentId] = useState(null)
  const [dentistId, setDentistId] = useState('any')
  const [dayKey, setDayKey] = useState(null)
  const [hour, setHour] = useState(null)
  const [details, setDetails] = useState(EMPTY_DETAILS)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [ref, setRef] = useState(null)

  const days = useMemo(() => upcomingDays(10), [open])

  /* Reset the flow each time it opens, applying any preset from the page. */
  useEffect(() => {
    if (!open) return
    const t = preset.treatment ?? null
    const d = preset.dentist ?? 'any'
    setTreatmentId(t)
    setDentistId(d)
    setDayKey(days[0].key)
    setHour(null)
    setErrors({})
    setStatus('idle')
    setDirection(1)
    setStep(t ? (preset.dentist ? 2 : 1) : 0)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const treatment = treatments.find((t) => t.id === treatmentId)
  const eligible = treatment ? dentists.filter((d) => dentistsByCategory[treatment.category].includes(d.id)) : dentists
  const dentist = dentists.find((d) => d.id === dentistId)
  const day = days.find((d) => d.key === dayKey) ?? days[0]
  const slots = open ? slotsFor(day.date, dentistId === 'any' ? null : dentistId) : []
  const slot = slots.find((s) => s.hour === hour)
  const assignedDentist = dentist ?? dentists.find((d) => d.id === slot?.dentistId)

  /* A preset dentist who doesn't offer the chosen treatment falls back to "first available". */
  useEffect(() => {
    if (treatment && dentistId !== 'any' && !eligible.some((d) => d.id === dentistId)) setDentistId('any')
  }, [treatmentId]) // eslint-disable-line react-hooks/exhaustive-deps

  /* Keep the chosen day and time valid: skip fully booked days and drop a time the new dentist can't do. */
  useEffect(() => {
    if (!open) return
    const who = dentistId === 'any' ? null : dentistId
    const hasFree = (d) => slotsFor(d.date, who).some((s) => s.available)
    const current = days.find((d) => d.key === dayKey)
    if (!current || !hasFree(current)) {
      setDayKey((days.find(hasFree) ?? days[0]).key)
      setHour(null)
    } else if (hour !== null && !slotsFor(current.date, who).find((s) => s.hour === hour)?.available) {
      setHour(null)
    }
  }, [open, dentistId, step]) // eslint-disable-line react-hooks/exhaustive-deps

  const canContinue = [!!treatment, true, hour !== null && slot?.available, true][step]

  const go = (next) => {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  const submit = (event) => {
    event?.preventDefault()
    const found = validateDetails(details)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`bk-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    /* Front-end simulation: replace with a call to your booking backend. */
    window.setTimeout(() => {
      setRef(reference())
      setStatus('done')
      setDirection(1)
      setStep(4)
    }, 1000)
  }

  const setField = (key) => (e) => {
    const next = { ...details, [key]: e.target.value }
    setDetails(next)
    if (errors[key]) setErrors(validateDetails(next))
  }

  const startDate = slot ? new Date(day.date.getFullYear(), day.date.getMonth(), day.date.getDate(), Math.floor(hour), (hour % 1) * 60) : null
  const dateLabel = day.date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

  const grouped = slots.reduce((acc, s) => {
    const p = periodOf(s.hour)
    ;(acc[p] ||= []).push(s)
    return acc
  }, {})

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="bk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <div className="bk__backdrop" onClick={onClose} />
          <motion.div
            ref={panelRef}
            className="bk__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bk-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Summary column */}
            <aside className="bk__side">
              <p className="bk__brand">
                alba<em>dental studio</em>
              </p>
              <h2 id="bk-title" className="bk__title">
                {step === 4 ? (
                  <>
                    You’re <em>booked.</em>
                  </>
                ) : (
                  <>
                    Book your <em>visit.</em>
                  </>
                )}
              </h2>
              <ul className="bk__summary">
                <li className={treatment ? 'is-set' : ''}>
                  <Sparkles size={16} aria-hidden="true" />
                  <span>
                    <small>Treatment</small>
                    {treatment ? treatment.name : 'Not chosen yet'}
                  </span>
                </li>
                <li className={step > 1 || dentistId !== 'any' ? 'is-set' : ''}>
                  <User size={16} aria-hidden="true" />
                  <span>
                    <small>Dentist</small>
                    {dentist ? dentist.name : assignedDentist && slot ? `${assignedDentist.name} (first available)` : 'First available'}
                  </span>
                </li>
                <li className={slot ? 'is-set' : ''}>
                  <CalendarCheck2 size={16} aria-hidden="true" />
                  <span>
                    <small>When</small>
                    {slot ? `${dateLabel}, ${formatHour(hour)}` : 'Pick a time'}
                  </span>
                </li>
                {treatment && (
                  <li className="is-set">
                    <Clock size={16} aria-hidden="true" />
                    <span>
                      <small>Duration · from</small>
                      {formatDuration(treatment.duration)} · {formatINR(treatment.price)}
                    </span>
                  </li>
                )}
              </ul>
              <p className="bk__assure">Free cancellation up to 4 hours before. No payment needed now.</p>
            </aside>

            {/* Main column */}
            <div className="bk__main">
              <div className="bk__top">
                {step < 4 ? (
                  <ol className="bk__steps" aria-label="Booking progress">
                    {STEPS.map((label, i) => (
                      <li key={label} className={i === step ? 'is-current' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                        <span className="bk__step-dot">{i < step ? <Check size={12} strokeWidth={3} /> : i + 1}</span>
                        <span className="bk__step-label">{label}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <span />
                )}
                <button ref={initialFocusRef} type="button" className="bk__close" onClick={onClose} aria-label="Close booking">
                  <X size={20} strokeWidth={2} />
                </button>
              </div>

              <div className="bk__body">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={step}
                    className="bk__pane"
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -28 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {step === 0 && (
                      <>
                        <h3 className="bk__h">What would you like to book?</h3>
                        {categories.map((c) => (
                          <div key={c.id} className="bk__group">
                            <p className="bk__group-label">{c.label}</p>
                            <div className="bk__options" role="radiogroup" aria-label={c.label}>
                              {treatments
                                .filter((t) => t.category === c.id)
                                .map((t) => (
                                  <button
                                    key={t.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={treatmentId === t.id}
                                    className="bk__option"
                                    onClick={() => setTreatmentId(t.id)}
                                  >
                                    <span className="bk__option-icon">
                                      <TreatmentIcon name={t.icon} size={18} />
                                    </span>
                                    <span className="bk__option-text">
                                      <strong>{t.name}</strong>
                                      <small>
                                        {formatDuration(t.duration)} · from {formatINR(t.price)}
                                      </small>
                                    </span>
                                    <span className="bk__radio" aria-hidden="true" />
                                  </button>
                                ))}
                            </div>
                          </div>
                        ))}
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <h3 className="bk__h">Who would you like to see?</h3>
                        <div className="bk__dentists" role="radiogroup" aria-label="Dentist">
                          <button type="button" role="radio" aria-checked={dentistId === 'any'} className="bk__dentist bk__dentist--any" onClick={() => setDentistId('any')}>
                            <span className="bk__any-icon">
                              <Sparkles size={22} strokeWidth={1.75} />
                            </span>
                            <span className="bk__option-text">
                              <strong>First available</strong>
                              <small>Most slots · we’ll match the right specialist</small>
                            </span>
                            <span className="bk__radio" aria-hidden="true" />
                          </button>
                          {eligible.map((d) => (
                            <button key={d.id} type="button" role="radio" aria-checked={dentistId === d.id} className="bk__dentist" onClick={() => setDentistId(d.id)}>
                              <SmartImage id={d.photo} alt="" sizes="64px" className="bk__avatar" />
                              <span className="bk__option-text">
                                <strong>{d.name}</strong>
                                <small>
                                  {d.role} · {d.years} yrs
                                </small>
                              </span>
                              <span className="bk__radio" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                        {treatment && eligible.length === 1 && (
                          <p className="bk__note">{treatment.name} is handled by our specialist, {eligible[0].name}.</p>
                        )}
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <h3 className="bk__h">Pick a day and time</h3>
                        <div className="bk__days" role="radiogroup" aria-label="Day">
                          {days.map((d, i) => {
                            const free = slotsFor(d.date, dentistId === 'any' ? null : dentistId).filter((s) => s.available).length
                            return (
                              <button
                                key={d.key}
                                type="button"
                                role="radio"
                                aria-checked={dayKey === d.key}
                                disabled={free === 0}
                                className="bk__day"
                                onClick={() => {
                                  setDayKey(d.key)
                                  setHour(null)
                                }}
                              >
                                <small>{i === 0 ? 'Today' : d.date.toLocaleDateString('en-IN', { weekday: 'short' })}</small>
                                <strong>{d.date.getDate()}</strong>
                                <span className="bk__day-free">{free ? `${free} free` : 'Full'}</span>
                              </button>
                            )
                          })}
                        </div>

                        {Object.entries(grouped).map(([period, list]) => (
                          <div key={period} className="bk__group">
                            <p className="bk__group-label">{period}</p>
                            <div className="bk__slots" role="radiogroup" aria-label={`${period} times`}>
                              {list.map((s) => (
                                <button
                                  key={s.hour}
                                  type="button"
                                  role="radio"
                                  aria-checked={hour === s.hour}
                                  disabled={!s.available}
                                  className="bk__slot"
                                  onClick={() => setHour(s.hour)}
                                >
                                  {formatHour(s.hour)}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                        {slots.every((s) => !s.available) && <p className="bk__note">No times left on this day — try the next one.</p>}
                      </>
                    )}

                    {step === 3 && (
                      <form id="bk-form" className="bk__form" noValidate onSubmit={submit}>
                        <h3 className="bk__h">Almost done — your details</h3>
                        <div className="bk__toggle" role="radiogroup" aria-label="Have you visited before?">
                          <button type="button" role="radio" aria-checked={details.newPatient} onClick={() => setDetails({ ...details, newPatient: true })}>
                            First visit
                          </button>
                          <button type="button" role="radio" aria-checked={!details.newPatient} onClick={() => setDetails({ ...details, newPatient: false })}>
                            Returning patient
                          </button>
                        </div>
                        <div className="field" data-invalid={errors.name ? 'true' : undefined}>
                          <label htmlFor="bk-name">Full name</label>
                          <input id="bk-name" autoComplete="name" value={details.name} onChange={setField('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'bk-name-err' : undefined} />
                          {errors.name && <span id="bk-name-err" className="field__error">{errors.name}</span>}
                        </div>
                        <div className="bk__row">
                          <div className="field" data-invalid={errors.phone ? 'true' : undefined}>
                            <label htmlFor="bk-phone">Mobile number</label>
                            <input id="bk-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxx xxxxx" value={details.phone} onChange={setField('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'bk-phone-err' : undefined} />
                            {errors.phone && <span id="bk-phone-err" className="field__error">{errors.phone}</span>}
                          </div>
                          <div className="field" data-invalid={errors.email ? 'true' : undefined}>
                            <label htmlFor="bk-email">Email (optional)</label>
                            <input id="bk-email" type="email" autoComplete="email" value={details.email} onChange={setField('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'bk-email-err' : undefined} />
                            {errors.email && <span id="bk-email-err" className="field__error">{errors.email}</span>}
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor="bk-notes">Anything we should know? (optional)</label>
                          <textarea id="bk-notes" value={details.notes} onChange={setField('notes')} placeholder="Sensitive teeth, anxiety, a specific concern…" />
                        </div>
                      </form>
                    )}

                    {step === 4 && (
                      <div className="bk__done" role="status">
                        <span className="bk__done-check">
                          <Check size={30} strokeWidth={2.5} />
                        </span>
                        <h3 className="bk__h">See you {dateLabel.split(',')[0]}, {details.name.trim().split(' ')[0]}.</h3>
                        <p>
                          We’ve sent a confirmation to {details.phone}. A reminder follows 24 hours before your visit.
                        </p>
                        <dl className="bk__ticket">
                          <div>
                            <dt>Reference</dt>
                            <dd className="bk__ref">{ref}</dd>
                          </div>
                          <div>
                            <dt>When</dt>
                            <dd>
                              {dateLabel} · {formatHour(hour)}
                            </dd>
                          </div>
                          <div>
                            <dt>With</dt>
                            <dd>{assignedDentist?.name}</dd>
                          </div>
                          <div>
                            <dt>For</dt>
                            <dd>{treatment?.name}</dd>
                          </div>
                        </dl>
                        <div className="bk__done-actions">
                          <button
                            type="button"
                            className="btn btn--soft"
                            onClick={() =>
                              downloadIcs({
                                title: `${treatment.name} · ALBA Dental Studio`,
                                start: startDate,
                                minutes: treatment.duration,
                                location: contact.address,
                                description: `With ${assignedDentist?.name}. Ref ${ref}.`,
                              })
                            }
                          >
                            <CalendarPlus size={18} />
                            Add to calendar
                          </button>
                          <button type="button" className="btn btn--primary" onClick={onClose}>
                            Done
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {step < 4 && (
                <div className="bk__foot">
                  {step > 0 ? (
                    <button type="button" className="btn btn--soft" onClick={() => go(step - 1)}>
                      <ArrowLeft size={18} />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < 3 ? (
                    <button type="button" className="btn btn--primary" disabled={!canContinue} onClick={() => go(step + 1)}>
                      Continue
                      <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button type="submit" form="bk-form" className="btn btn--primary" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Confirming…' : 'Confirm appointment'}
                      <Check size={18} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
