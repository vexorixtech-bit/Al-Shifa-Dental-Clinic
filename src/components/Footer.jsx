import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
} from 'lucide-react'
import Logo from './Logo'
import { WhatsAppIcon, ToothMark } from './icons'
import {
  clinic,
  directionsUrl,
  navLinks,
  whatsappHref,
} from '../data/clinic'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-700/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 text-white/[0.035]"
      >
        <ToothMark className="h-80 w-80 -rotate-12" />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-16 pb-10 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.7fr_1fr] lg:gap-16">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-[12.5px] leading-6 text-brand-100/60">
              Considered, personal dental care for families in Hosur — led by
              Dr. Anisa, Chief Dental Surgeon.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0e7a4d] px-4 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#0a6340]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp us
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[11px] font-semibold text-brand-100/80 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Find the clinic
              </a>
            </div>
          </div>

          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-brand-300/70">
              Explore
            </p>
            <nav aria-label="Footer" className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex w-fit items-center gap-2 text-[12px] font-medium text-brand-100/65 transition-colors hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-3 w-3 text-brand-300/0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300/70"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-brand-300/70">
              Visit us
            </p>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300"
                  aria-hidden="true"
                />
                <address className="text-[11.5px] leading-5 text-brand-100/60 not-italic">
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.line3}
                  <br />
                  {clinic.address.line4}
                </address>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:+91${clinic.phonePrimary}`}
                    className="py-1 text-[11.5px] font-semibold text-brand-100/75 transition-colors hover:text-white"
                  >
                    {clinic.phonePrimaryDisplay}
                  </a>
                  <a
                    href={`tel:+91${clinic.phoneSecondary}`}
                    className="py-1 text-[11.5px] font-semibold text-brand-100/75 transition-colors hover:text-white"
                  >
                    {clinic.phoneSecondaryDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-300"
                  aria-hidden="true"
                />
                <p className="text-[11.5px] leading-5 text-brand-100/60">
                  Mon – Sat · 10 AM – 1 PM &amp; 5 – 8 PM
                  <br />
                  Sunday · 10 AM – 1 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-brand-100/60">
            © {year} Al Shifa Dental Clinic. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <span className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-brand-100/55">
              Hosur · Tamil Nadu
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="group grid h-8 w-8 place-items-center rounded-full border border-white/15 text-brand-100/60 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
            >
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
