import { CalendarDays } from 'lucide-react'
import { getClinicStatus } from '../data/clinic'

export default function Hero() {
  const { todayHours } = getClinicStatus()

  return (
    <section
      id="home"
      aria-label="Al Shifa Dental Clinic"
      className="relative w-full overflow-hidden bg-brand-100"
    >
      <img
        src="/images/hero.jpg"
        alt="Dentist caring for a patient at a bright, modern dental clinic"
        className="absolute left-1/2 top-0 h-full w-[90%] -translate-x-1/2 object-cover object-center"
        fetchPriority="high"
      />

      <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-2xl border border-white/60 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md sm:left-6 sm:top-6">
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
