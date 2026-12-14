import { ArrowRight, Layers, ScanLine, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const features = [
  {
    icon: ScanLine,
    title: 'Digital 3D scans',
    text: 'Detailed digital impressions for precise, considered treatment planning.',
  },
  {
    icon: Layers,
    title: 'Mould-free impressions',
    text: 'A more comfortable experience — no physical moulds required.',
  },
  {
    icon: Sparkles,
    title: 'Minimally invasive',
    text: 'Focused on preserving as much natural tooth structure as possible.',
  },
]

export default function Technology() {
  return (
    <section
      id="technology"
      className="relative isolate overflow-hidden bg-brand-50 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-brand-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/70 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              label="High Tech Hospitality"
              title={
                <>
                  Advanced Dentistry.{' '}
                  <span className="block italic text-brand-700">
                    Better Patient Experience.
                  </span>
                </>
              }
              description="Intraoral scanning for minimally invasive techniques – replaces physical moulds with fast and digital 3D scans."
            />

            <div className="mt-8 space-y-4">
              {features.map(
                ({ icon: Icon, title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3.5 border-b border-brand-900/[0.08] pb-4 last:border-0 last:pb-0"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-700 shadow-sm ring-1 ring-brand-900/5">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-brand-950">
                        {title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-5 text-slate-600">
                        {text}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-brand-900/15 bg-white px-5 py-3 text-[12px] font-semibold text-brand-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-900/30 hover:bg-brand-50"
            >
              Ask about digital scanning
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={140} className="relative">
            <div className="relative mx-auto w-full max-w-[510px]">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-full w-full rounded-[2.5rem] border border-brand-300/60 sm:-right-5 sm:-top-5"
              />
              <div
                aria-hidden="true"
                className="absolute -left-10 bottom-16 h-40 w-40 rounded-full bg-brand-200/60 blur-3xl"
              />

              <div className="relative overflow-hidden rounded-[2.25rem] bg-brand-900 shadow-[0_40px_90px_-40px_rgba(46,16,101,0.55)] ring-1 ring-brand-900/5 sm:rounded-[2.5rem]">
                <img
                  src="/images/technology.jpg"
                  alt="Dentists reviewing 3D digital dental scans on a computer screen"
                  className="aspect-square w-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-950/65 via-brand-950/5 to-transparent"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  Digital workflow
                </span>

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-900">
                      <ScanLine className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-brand-950">
                        Intraoral scanning
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-500">
                        Mould-free digital impressions
                      </p>
                    </div>
                    <span className="ml-auto rounded-full bg-brand-900 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-white">
                      3D
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -left-2 top-8 rounded-2xl bg-white px-4 py-3 shadow-[0_24px_50px_-26px_rgba(46,16,101,0.5)] ring-1 ring-brand-900/5 sm:-left-6">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-brand-700">
                  No physical
                </p>
                <p className="mt-1 font-display text-lg leading-none text-brand-950">
                  Moulds
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
