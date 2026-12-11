import { useEffect, useState } from 'react'
import { CalendarPlus, Phone } from 'lucide-react'
import { contact } from '../data/site.js'
import './MobileBar.css'

/* Thumb-reach call / book bar on phones, shown once the hero buttons scroll away. */
export default function MobileBar({ onBook }) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`mbar ${shown ? 'is-shown' : ''}`} aria-hidden={!shown}>
      <a href={contact.phoneHref} className="mbar__call" tabIndex={shown ? 0 : -1}>
        <Phone size={18} strokeWidth={2} />
        Call
      </a>
      <button type="button" className="mbar__book" onClick={() => onBook()} tabIndex={shown ? 0 : -1}>
        <CalendarPlus size={18} strokeWidth={2} />
        Book appointment
      </button>
    </div>
  )
}
