import { hours } from '../data/site.js'

/* 12000 → "₹12,000" */
export function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ block: 'start' })
}

export function whatsappLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/* Monday = 0 … Sunday = 6 */
export function dayIndex(date = new Date()) {
  return (date.getDay() + 6) % 7
}

/* 17.5 → "5:30 pm" */
export function formatHour(h) {
  const hour = Math.floor(h)
  const min = Math.round((h - hour) * 60)
  const suffix = hour >= 12 ? 'pm' : 'am'
  return `${((hour + 11) % 12) + 1}${min ? `:${pad(min)}` : ''} ${suffix}`
}

export function clinicStatus(date = new Date()) {
  const [open, close] = hours[dayIndex(date)]
  const now = date.getHours() + date.getMinutes() / 60
  if (now >= open && now < close) return { open: true, label: `Open now · until ${formatHour(close)}` }
  if (now < open) return { open: false, label: `Opens today at ${formatHour(open)}` }
  const [nextOpen] = hours[(dayIndex(date) + 1) % 7]
  return { open: false, label: `Opens tomorrow at ${formatHour(nextOpen)}` }
}

export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h} hr ${m} min` : `${h} hr`
}
