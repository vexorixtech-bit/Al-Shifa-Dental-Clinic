

export default function Logo({
  tone = 'dark',
  href = '#home',
  onClick,
  className = '',
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <img
        src="/images/logo.jpeg"
        alt="Al Shifa Dental Clinic"
        className="h-11 w-11 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[22px] font-semibold tracking-[0.1em] ${
            tone === 'light' ? 'text-white' : 'text-brand-950'
          }`}
        >
          AL SHIFA
        </span>
        <span
          className={`mt-1 text-[9px] font-bold uppercase tracking-[0.34em] ${
            tone === 'light' ? 'text-brand-200/80' : 'text-brand-900/70'
          }`}
        >
          Dental Clinic
        </span>
      </span>
    </a>
  )
}
