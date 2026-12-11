import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Highlights from './components/Highlights.jsx'
import Treatments from './components/Treatments.jsx'
import SmileResults from './components/SmileResults.jsx'
import FirstVisit from './components/FirstVisit.jsx'
import CostEstimator from './components/CostEstimator.jsx'
import Dentists from './components/Dentists.jsx'
import Reviews from './components/Reviews.jsx'
import Faq from './components/Faq.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'
import BookingFlow from './components/BookingFlow.jsx'
import MobileBar from './components/MobileBar.jsx'

export default function App() {
  /* null = closed; otherwise an optional preset { treatment, dentist } */
  const [booking, setBooking] = useState(null)
  const book = useCallback((preset = {}) => setBooking(preset), [])
  const closeBooking = useCallback(() => setBooking(null), [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#treatments" className="skip-link">
        Skip to treatments
      </a>
      <Navbar onBook={book} />
      <main id="top">
        <Hero onBook={book} />
        <Highlights />
        <Treatments onBook={book} />
        <SmileResults />
        <FirstVisit />
        <CostEstimator onBook={book} />
        <Dentists onBook={book} />
        <Reviews />
        <Faq />
        <Visit onBook={book} />
      </main>
      <Footer />
      <MobileBar onBook={book} />
      <BookingFlow preset={booking} onClose={closeBooking} />
    </MotionConfig>
  )
}
