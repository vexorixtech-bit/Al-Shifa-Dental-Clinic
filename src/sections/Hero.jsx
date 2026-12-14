import { CalendarDays } from 'lucide-react'
import { getClinicStatus } from '../data/clinic'

export default function Hero() {
  const { todayHours } = getClinicStatus()

  return (
    <section
      id="home"
      aria-label="Al Shifa Dental Clinic"
      className="relative h-[calc(100svh-80px)] min-h-[320px] w-full overflow-hidden bg-brand-100"
    >
      <img
        src="/images/hero.jpg"
        alt="Dentist caring for a patient at a bright, modern dental clinic"
        className="absolute inset-0 h-full w-[90%] left-1/2 -translate-x-1/2 object-cover object-center"
        fetchPriority="high"
      />

      <div className="absolute left-6 top-6 z-10 max-w-[calc(100%-3rem)] rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-md sm:left-10 sm:top-10 lg:left-30 lg:top-12">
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
