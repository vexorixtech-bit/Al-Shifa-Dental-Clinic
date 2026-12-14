import {
  ArrowUpRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, whatsappHref } from '../data/clinic'
import Logo from './Logo'
import { WhatsAppIcon } from './icons'

const sectionIds = navLinks.map((link) => link.href.slice(1))

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="hidden bg-brand-950 text-brand-100/75 lg:block">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 py-2.5 text-[10.5px] font-medium tracking-wide">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              Old Bangalore Road, Hosur
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              Mon – Sat · 10 AM – 1 PM &amp; 5 – 8 PM
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-brand-200/60">Call us</span>
            <a
              href="tel:+919742376208"
              className="transition-colors hover:text-white"
            >
              97423 76208
            </a>
            <span className="text-white/25">·</span>
            <a
              href="tel:+919629414394"
              className="transition-colors hover:text-white"
            >
              96294 14394
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-brand-900/10 bg-white/95 shadow-[0_12px_35px_-28px_rgba(46,16,101,0.55)] backdrop-blur-xl'
            : 'border-transparent bg-white/85 backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
          <Logo onClick={closeMenu} />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-brand-50 text-brand-900'
                      : 'text-brand-950/60 hover:bg-brand-50/70 hover:text-brand-900'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-[#0e7a4d]/20 px-4 py-2.5 text-[11.5px] font-bold text-[#0d6e48] transition-colors hover:bg-[#0e7a4d]/5 md:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-brand-900 px-5 py-3 text-[12px] font-semibold text-white shadow-[0_12px_28px_-16px_rgba(46,16,101,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800 sm:inline-flex"
            >
              Book Appointment
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-11 w-11 place-items-center rounded-full border border-brand-900/10 bg-white text-brand-900 transition-colors hover:bg-brand-50 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-menu"
            className="animate-menu-in max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-brand-900/10 bg-white lg:hidden"
          >
            <div className="mx-auto w-full max-w-[1600px] px-5 py-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.href.slice(1)
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center justify-between border-b border-brand-900/5 py-3.5 text-sm font-semibold transition-colors ${
                        isActive ? 'text-brand-900' : 'text-brand-950/65'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-brand-400">
                          0{index + 1}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-brand-400"
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </nav>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+919742376208"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-900/10 bg-white px-4 py-3 text-xs font-semibold text-brand-900 transition-colors hover:bg-brand-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call us
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0e7a4d] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0a6340]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Book Appointment
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[10.5px] leading-relaxed text-slate-500">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                Old Bangalore Road, Hosur – 635 109
              </p>
            </div>
          </div>
        ) : null}
      </header>
    </>
  )
}
