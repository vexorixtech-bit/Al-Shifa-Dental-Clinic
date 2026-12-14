import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ToothMark } from '../components/icons'
import {
  clinic,
  directionsUrl,
  mapEmbedUrl,
} from '../data/clinic'

export default function MapSection() {
  return (
    <section
      id="map"
      className="relative overflow-hidden bg-[#faf9fd] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-brand-100/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="Find Us"
            title={
              <>
                Easy to find,
                <span className="italic text-brand-700"> right on Old Bangalore Road.</span>
              </>
            }
            description="Opposite Vasanth & Co in Hosur. Use the map for turn-by-turn directions to the clinic."
          />

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-900 px-5 py-3.5 text-[12px] font-semibold text-white shadow-[0_16px_35px_-18px_rgba(46,16,101,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-brand-900/10 bg-brand-100 shadow-[0_30px_80px_-50px_rgba(46,16,101,0.55)]">
            <iframe
              title="Map showing Al Shifa Dental Clinic in Hosur, Tamil Nadu"
              src={mapEmbedUrl}
              className="h-[400px] w-full border-0 md:h-[500px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-56 bg-gradient-to-t from-brand-950/25 to-transparent md:block"
            />

            <span className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-brand-900 shadow-sm backdrop-blur md:flex">
              <MapPin className="h-3 w-3 text-brand-600" aria-hidden="true" />
              Hosur, Tamil Nadu
            </span>

            <div className="relative z-10 m-4 -mt-24 rounded-[1.5rem] border border-brand-900/5 bg-white/95 p-5 shadow-[0_24px_60px_-30px_rgba(30,10,70,0.5)] backdrop-blur-md sm:m-6 sm:-mt-24 sm:max-w-sm md:absolute md:bottom-6 md:left-6 md:m-0 md:w-[22rem]">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-900 text-white">
                  <ToothMark className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-xl leading-tight text-brand-950">
                    Al Shifa Dental Clinic
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-5 text-slate-500">
                    {clinic.address.line1}
                    <br />
                    {clinic.address.line2}
                    <br />
                    {clinic.address.line3}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand-900 px-4 py-2.5 text-[10.5px] font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Directions
                </a>
                <a
                  href={`tel:+91${clinic.phonePrimary}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-900/10 px-4 py-2.5 text-[10.5px] font-semibold text-brand-900 transition-colors hover:bg-brand-50"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>

          <p className="mt-3 text-right text-[9.5px] text-slate-500">
            Map not loading?{' '}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand-700 underline decoration-brand-700/25 underline-offset-2 hover:text-brand-900"
            >
              Open in Google Maps
              <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
