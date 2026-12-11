import { dentists, hours } from '../data/site.js'
import { dayIndex } from './format.js'

/*
  Appointment availability for the demo. Slots are generated from opening hours,
  then a stable pseudo-random share is marked as already booked so the calendar
  looks lived-in but never changes between renders.
*/

function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

/* The next `count` calendar days, starting today. */
export function upcomingDays(count = 10, from = new Date()) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    return { date, day: dayIndex(date), offset: i, key: date.toISOString().slice(0, 10) }
  })
}

function dateSeed(date) {
  return date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate()
}

/* Half-hour slots for a dentist (or anyone, when dentistId is null) on a date. */
export function slotsFor(date, dentistId = null, now = new Date()) {
  const day = dayIndex(date)
  const [open, close] = hours[day]
  const team = dentistId ? dentists.filter((d) => d.id === dentistId) : dentists
  const working = team.filter((d) => d.days.includes(day))
  const isToday = date.toDateString() === now.toDateString()
  const nowH = now.getHours() + now.getMinutes() / 60

  const slots = []
  for (let h = open; h < close - 0.25; h += 0.5) {
    if (h >= 13 && h < 14 && day !== 6) continue // lunch
    const free = working.filter((d, i) => seeded(dateSeed(date) + h * 7 + d.id.length * 13 + i) > 0.55)
    const past = isToday && h <= nowH + 0.5
    slots.push({ hour: h, available: !past && free.length > 0, dentistId: free[0]?.id ?? null })
  }
  return slots
}

export function periodOf(hour) {
  if (hour < 12) return 'Morning'
  if (hour < 17) return 'Afternoon'
  return 'Evening'
}

/* First open slot from now, for the hero's "next available" card. */
export function nextAvailable(now = new Date()) {
  for (const { date } of upcomingDays(7, now)) {
    const slot = slotsFor(date, null, now).find((s) => s.available)
    if (slot) return { date, ...slot }
  }
  return null
}
