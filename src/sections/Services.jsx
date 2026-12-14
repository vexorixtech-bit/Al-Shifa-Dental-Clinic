import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceModal from '../components/ServiceModal'
import { services } from '../data/clinic'

export default function Services({ onBook }) {
  const [activeService, setActiveService] = useState(null)

  const handleBook = (treatment) => {
    setActiveService(null)
    onBook?.(treatment)
  }

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#faf9fd] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 h-72 w-72 rounded-full bg-brand-100/50 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Our Services"
            title={
              <>
                Complete Dental Care{' '}
                <span className="block italic text-brand-700">
                  for Every Smile
                </span>
              </>
            }
          />

          <div className="max-w-sm lg:pb-2 lg:text-right">
            <p className="text-[13.5px] leading-6 text-slate-600">
              Every treatment begins with a conversation. We explain your
              options clearly, plan around your comfort and help you choose what
              feels right.
            </p>
            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-900"
            >
              Not sure where to start? Book a consultation
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              delay={(index % 2) * 90}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-900/10 bg-white shadow-[0_18px_45px_-38px_rgba(46,16,101,0.55)] transition-all duration-500 hover:-translate-y-1 hover:border-brand-900/15 hover:shadow-[0_30px_65px_-35px_rgba(46,16,101,0.5)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-brand-950/5 to-transparent"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-brand-900 shadow-sm backdrop-blur">
                    {service.number}
                  </span>

                  <h3 className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-brand-900/95 px-5 py-2.5 font-display text-[18px] leading-tight tracking-wide text-white shadow-lg backdrop-blur sm:text-[19px]">
                    {service.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex-1 text-[13px] leading-6 text-slate-600">
                    {service.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-brand-900/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      aria-haspopup="dialog"
                      className="group/more inline-flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.17em] text-brand-900"
                    >
                      More
                      <span className="grid h-8 w-8 place-items-center rounded-full border border-brand-900/15 transition-all duration-300 group-hover/more:border-brand-900 group-hover/more:bg-brand-900 group-hover/more:text-white">
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <span className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-brand-900/65">
                      Consultation first
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBook={handleBook}
      />
    </section>
  )
}
