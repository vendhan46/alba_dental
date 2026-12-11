import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, Menu, Phone, X } from 'lucide-react'
import Logo from './ui/Logo.jsx'
import useDialog from '../lib/useDialog.js'
import { contact, navLinks } from '../data/site.js'
import './Navbar.css'

const EASE = [0.22, 1, 0.36, 1]
const IDS = navLinks.map((l) => l.id)

function useActiveSection() {
  const [state, setState] = useState({ active: null, scrolled: false })
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let active = null
      for (const id of IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) active = id
      }
      const scrolled = window.scrollY > 16
      setState((p) => (p.active === active && p.scrolled === scrolled ? p : { active, scrolled }))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return state
}

export default function Navbar({ onBook }) {
  const { active, scrolled } = useActiveSection()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { panelRef, initialFocusRef } = useDialog(open, close)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container">
        <div className="nav__bar">
          <Logo onClick={close} />

          <nav aria-label="Primary" className="nav__desktop">
            <ul className="nav__links">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="nav__link" aria-current={active === l.id ? 'true' : undefined}>
                    {active === l.id && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ duration: 0.4, ease: EASE }} />}
                    <span className="nav__label">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <a href={contact.phoneHref} className="nav__call" aria-label={`Call ${contact.phone}`}>
              <Phone size={18} strokeWidth={1.75} />
            </a>
            <button type="button" className="btn btn--primary btn--sm nav__book" onClick={() => onBook()}>
              <CalendarPlus size={17} strokeWidth={2} />
              Book a visit
            </button>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="sheet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="sheet__backdrop" onClick={close} />
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              className="sheet__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ y: -24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -16, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="sheet__top">
                <Logo onClick={close} />
                <button ref={initialFocusRef} type="button" className="nav__toggle sheet__close" onClick={close} aria-label="Close menu">
                  <X size={22} strokeWidth={1.75} />
                </button>
              </div>
              <ul className="sheet__links">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={close}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="sheet__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--block"
                  onClick={() => {
                    close()
                    onBook()
                  }}
                >
                  Book a visit
                </button>
                <a href={contact.phoneHref} className="btn btn--soft btn--block">
                  <Phone size={17} /> {contact.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
