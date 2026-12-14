import { useRef } from 'react'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import WhatsAppFab from './components/WhatsAppFab'
import AboutDentist from './sections/AboutDentist'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import MapSection from './sections/MapSection'
import Reviews from './sections/Reviews'
import Services from './sections/Services'
import Technology from './sections/Technology'
import VisitingHours from './sections/VisitingHours'

export default function App() {
  const contactRef = useRef(null)
  const handleBookTreatment = (treatment) => {
    contactRef.current?.prefillTreatment(treatment)
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        <Hero />
        <AboutDentist />
        <Services onBook={handleBookTreatment} />
        <Technology />
        <Reviews />
        <VisitingHours />
        <Contact ref={contactRef} />
        <MapSection />
      </main>

      <Footer />
      <WhatsAppFab />
    </div>
  )
}
