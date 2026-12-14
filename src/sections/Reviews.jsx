import { Info, Quote } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const placeholders = [
  {
    quote: 'This space is reserved for a verified patient review.',
    label: 'Review placeholder',
  },
  {
    quote: 'Real feedback from our patients will appear here.',
    label: 'Review placeholder',
  },
  {
    quote: 'Your experience could be the first story shared here.',
    label: 'Review placeholder',
  },
]

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-mist py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <Reveal>
          <SectionHeading
            align="center"
            label="Reviews"
            title={
              <>
                Patient stories,
                <span className="italic text-brand-700"> in their own words.</span>
              </>
            }
            description="We are preparing this space for verified feedback from the people who matter most — our patients."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {placeholders.map((item, index) => (
            <Reveal key={item.quote} delay={index * 90} className="h-full">
              <article className="flex h-full flex-col rounded-[1.75rem] border border-brand-900/10 bg-white p-6 shadow-[0_18px_45px_-38px_rgba(46,16,101,0.5)]">
                <div className="flex items-start justify-between gap-4">
                  <Quote
                    className="h-8 w-8 text-brand-200"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-brand-900/70">
                    Placeholder
                  </span>
                </div>

                <p className="mt-6 flex-1 font-display text-[22px] leading-snug text-brand-950/80">
                  “{item.quote}”
                </p>

                <div className="mt-7 flex items-center gap-3 border-t border-brand-900/[0.07] pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-100 font-display text-lg text-brand-900">
                    P
                  </span>
                  <div>
                    <p className="text-[12px] font-bold text-brand-950">
                      Patient name
                    </p>
                    <p className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-brand-900/65">
                      {item.label}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-[10.5px] leading-5 text-slate-600">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600/60" aria-hidden="true" />
            Placeholder content only — no patient names, testimonials or ratings
            have been invented.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
