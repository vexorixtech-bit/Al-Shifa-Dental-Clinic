
import { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { getClinicStatus } from '../data/clinic'

const heroImages = [
  {
    src: '/images/hero/Heroimage1.webp',
    alt: 'Healthy smiles and brighter lives with expert dental care',
  },
  {
    src: '/images/hero/Heroimage2.webp',
    alt: 'Restore your smile with dental implants',
  },
  {
    src: '/images/hero/Heroimage3.webp',
    alt: 'Your smile is our priority',
  },
  {
    src: '/images/hero/Heroimage4.webp',
    alt: 'Advanced dental technology for better care',
  },
  {
    src: '/images/hero/Heroimage5.webp',
    alt: 'Healthy smiles for the whole family',
  },
]

export default function Hero() {
  const { todayHours } = getClinicStatus()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      aria-label="Al Shifa Dental Clinic"
      className="relative h-[clamp(480px,68svh,600px)] min-h-[320px] w-full overflow-hidden bg-brand-100 sm:h-[calc(100svh-73px)] lg:h-[calc(100svh-109px)]"
    >
      {heroImages.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className={`absolute left-0 top-1/2 h-auto max-h-full w-full -translate-y-1/2 object-contain object-center transition-opacity duration-1000 ease-in-out lg:left-1/2 lg:top-0 lg:h-full lg:max-h-none lg:w-[90%] lg:-translate-x-1/2 lg:translate-y-0 lg:object-cover lg:object-center ${
            activeSlide === index
              ? 'z-[1] opacity-100'
              : 'z-0 opacity-0'
          }`}
        />
      ))}

      {/* Open Today Card */}
      <div className="absolute left-[8%] top-6 z-10 max-w-[calc(90%-3rem)] rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-md sm:top-10 lg:top-12">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-900">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
          </span>

          <div className="min-w-0 leading-tight">
            <p className="text-[8px] font-bold uppercase tracking-[0.17em] text-brand-900/70">
              Open Today
            </p>
            <p className="mt-1 text-[10.5px] font-bold text-brand-950">
              {todayHours}
            </p>
          </div>
        </div>
      </div>


    </section>
  )
}
