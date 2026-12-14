import { ArrowUpRight } from 'lucide-react'

const base =
  'group/button inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary:
    'bg-brand-900 text-white shadow-[0_16px_35px_-16px_rgba(46,16,101,0.75)] hover:-translate-y-0.5 hover:bg-brand-800',
  secondary:
    'border border-brand-900/15 bg-white text-brand-900 hover:-translate-y-0.5 hover:border-brand-900/30 hover:bg-brand-50',
  light:
    'bg-white text-brand-900 shadow-[0_16px_35px_-20px_rgba(0,0,0,0.5)] hover:-translate-y-0.5 hover:bg-brand-50',
  outlineLight:
    'border border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10',
  lavender:
    'bg-brand-100 text-brand-900 hover:-translate-y-0.5 hover:bg-brand-200',
  whatsapp:
    'bg-[#0e7a4d] text-white shadow-[0_16px_35px_-18px_rgba(14,122,77,0.8)] hover:-translate-y-0.5 hover:bg-[#0a6340]',
  ghost: 'text-brand-900 hover:bg-brand-50',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5.5 py-3 text-[13px]',
  lg: 'px-7 py-3.5 text-sm',
}

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${
    sizes[size] ?? sizes.md
  } ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' ? (
        <Icon
          className="h-4 w-4 transition-transform duration-300 group-hover/button:-translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? (
        <Icon
          className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  )
}

export { ArrowUpRight }
