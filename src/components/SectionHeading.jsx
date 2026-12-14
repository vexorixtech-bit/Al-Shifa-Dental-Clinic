export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  tone = 'dark',
  className = '',
  descriptionClassName = '',
}) {
  const isLight = tone === 'light'
  const isCentered = align === 'center'

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span
          className={`h-px w-7 ${
            isLight ? 'bg-brand-300/60' : 'bg-brand-600/50'
          }`}
        />
        <span
          className={`text-[10.5px] font-bold uppercase tracking-[0.26em] ${
            isLight ? 'text-brand-200' : 'text-brand-700'
          }`}
        >
          {label}
        </span>
        <span
          className={`h-px w-7 ${
            isLight ? 'bg-brand-300/60' : 'bg-brand-600/50'
          } ${isCentered ? '' : 'hidden'}`}
        />
      </div>

      <h2
        className={`mt-5 font-display text-[clamp(2.35rem,4.5vw,3.65rem)] leading-[1.04] tracking-[-0.022em] ${
          isLight ? 'text-white' : 'text-brand-950'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-5 max-w-xl text-[14.5px] leading-7 ${
            isLight ? 'text-brand-100/75' : 'text-slate-600'
          } ${isCentered ? 'mx-auto' : ''} ${descriptionClassName}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
