/* Builds a small .ics file in the browser so a confirmed appointment can be added to any calendar. */
export function downloadIcs({ title, start, minutes, location, description }) {
  const end = new Date(start.getTime() + minutes * 60000)
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ALBA Dental Studio//Booking demo//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@alba-dental.example`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const url = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'alba-appointment.ics'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
