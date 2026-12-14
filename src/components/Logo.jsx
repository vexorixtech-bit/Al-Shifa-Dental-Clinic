import { ToothMark } from './icons'

export default function Logo({
  tone = 'dark',
  href = '#home',
  onClick,
  className = '',
}) {
  const light = tone === 'light'

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:-rotate-3 ${
          light
            ? 'bg-white/10 text-white ring-1 ring-white/20'
            : 'bg-brand-900 text-white ring-1 ring-brand-900/10'
        }`}
      >
        <ToothMark className="h-6 w-6" />
        <span
          className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ${
            light
              ? 'bg-brand-300 ring-brand-950'
              : 'bg-brand-300 ring-white'
          }`}
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[22px] font-semibold tracking-[0.1em] ${
            light ? 'text-white' : 'text-brand-950'
          }`}
        >
          AL SHIFA
        </span>
        <span
          className={`mt-1 text-[9px] font-bold uppercase tracking-[0.34em] ${
            light ? 'text-brand-200/80' : 'text-brand-900/70'
          }`}
        >
          Dental Clinic
        </span>
      </span>
    </a>
  )
}
