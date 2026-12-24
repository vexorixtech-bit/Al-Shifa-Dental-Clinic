
import { useEffect, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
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

  const previousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? heroImages.length - 1 : current - 1,
    )
  }

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroImages.length)
  }

  return (
    <section
      id="home"
      aria-label="Al Shifa Dental Clinic"
      className="relative h-[calc(100svh-80px)] min-h-[320px] w-full overflow-hidden bg-brand-100"
    >
      {heroImages.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className={`absolute left-1/2 top-0 h-full w-[90%] -translate-x-1/2 object-cover object-center transition-opacity duration-1000 ease-in-out ${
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

      {/* Previous Button */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-800 shadow-lg transition hover:bg-white sm:left-6 sm:h-12 sm:w-12"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-800 shadow-lg transition hover:bg-white sm:right-6 sm:h-12 sm:w-12"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
        {heroImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? 'true' : undefined}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? 'w-7 bg-brand-700'
                : 'w-2.5 bg-white/90 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
