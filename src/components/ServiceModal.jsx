import { CalendarDays, Check, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import Button from './Button'

export default function ServiceModal({ service, onClose, onBook }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!service) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [service, onClose])

  if (!service) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto bg-brand-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="animate-modal-in relative max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] rounded-t-[2rem] bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] sm:max-h-[92vh] sm:rounded-[2rem]"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-brand-100">
          <img
            src={service.image}
            alt={service.alt}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-brand-950/65 via-brand-950/10 to-transparent"
          />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-brand-900 shadow-lg backdrop-blur transition-colors hover:bg-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="absolute bottom-4 left-5 rounded-full bg-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
            Service {service.number}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="service-modal-title"
            className="font-display text-[2rem] leading-tight text-brand-950"
          >
            {service.title}
          </h3>
          <p className="mt-3 text-[13.5px] leading-6 text-slate-600">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2.5">
            {service.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-[12.5px] leading-5 text-brand-950/75">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 rounded-xl bg-brand-50 px-4 py-3 text-[11px] leading-5 text-brand-900/65">
            Suitability and treatment options are discussed during your
            consultation.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Button
              type="button"
              onClick={() => onBook(service.title)}
              icon={CalendarDays}
              iconPosition="left"
              className="w-full sm:flex-1"
            >
              Book this treatment
            </Button>
            <a
              href="tel:+919742376208"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-900/10 px-5 py-3 text-[12.5px] font-semibold text-brand-900 transition-colors hover:bg-brand-50"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call clinic
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
