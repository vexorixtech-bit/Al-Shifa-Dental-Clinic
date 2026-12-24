import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  Phone,
  Stethoscope,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { ToothMark } from '../components/icons'

const credentials = [
  {
    icon: GraduationCap,
    title: 'MDS',
    detail: 'Meenakshi Ammal Dental College and Hospital',
  },
  {
    icon: Award,
    title: 'BDS',
    detail: 'Sree Balaji Dental College',
  },
  {
    icon: Stethoscope,
    title: 'Chief Dental Surgeon',
    detail: 'Al Shifa Dental Clinic',
  },
  {
    icon: Building2,
    title: 'Visiting Consultant',
    detail: 'Government Sector Polyclinic',
  },
  {
    icon: BookOpen,
    title: 'Former Professor',
    detail: 'Karpaga Vinayaga Institute of Dental Sciences',
    tag: 'A decade',
  },
]

export default function AboutDentist() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-white py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-16 text-brand-900/[0.035]"
      >
        <ToothMark className="h-[26rem] w-[26rem] rotate-12" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-brand-50 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-brand-600/50" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-brand-700">
                About the dentist
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(2.5rem,4.8vw,3.8rem)] leading-[1.02] tracking-[-0.025em] text-brand-950">
              Meet Dr. Anisa,{' '}
              <span className="block italic text-brand-700">
                a dentist who listens.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-[14.5px] leading-7 text-slate-600">
              <p>
                Dr. Anisa is the Chief Dental Surgeon at Al Shifa Dental Clinic.
                Her approach is calm and considered, centred on helping every
                patient feel understood — not just treated.
              </p>
              <p>
                She brings a strong academic foundation to her practice. After a
                decade as a Professor at Karpaga Vinayaga Institute of Dental
                Sciences, she combines clinical care with her role as a visiting
                consultant for the Government Sector Polyclinic.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-900/65">
                Professional background
              </p>

              <ul className="mt-3 divide-y divide-brand-900/[0.07] border-y border-brand-900/[0.07]">
                {credentials.map(
                  ({ icon: Icon, title, detail, tag }) => (
                    <li
                      key={`${title}-${detail}`}
                      className="flex items-start gap-3.5 py-3"
                    >
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-900/5">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[12.5px] font-bold text-brand-950">
                            {title}
                          </p>
                          {tag ? (
                            <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.1em] text-brand-800">
                              {tag}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-5 text-slate-500">
                          {detail}
                        </p>
                      </div>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_16px_35px_-18px_rgba(46,16,101,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
              >
                Book a consultation
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="tel:+919742376208"
                className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[12.5px] font-semibold text-brand-900 transition-colors hover:bg-brand-50"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call the clinic
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative mx-auto w-full max-w-[480px]">
              <div
                aria-hidden="true"
                className="absolute -left-4 bottom-10 top-10 w-full rounded-[2.75rem] bg-brand-100/80"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 bottom-24 h-48 w-48 rounded-full bg-brand-200/50 blur-3xl"
              />

              <div className="relative overflow-hidden rounded-[2.25rem] bg-brand-100 shadow-[0_40px_80px_-40px_rgba(46,16,101,0.45)] ring-1 ring-brand-900/5 sm:rounded-[2.75rem]">
                {/* Temporary stock portrait — replace with Dr. Anisa's clinic photograph. */}
                <img
                  src="/images/dentist.jpeg"
                  alt="Portrait placeholder for Dr. Anisa"
                  className="aspect-[4/5] w-full object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-950/55 via-transparent to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-900">
                      <ToothMark className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-2xl leading-none text-brand-950">
                        Dr. Anisa
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-semibold text-brand-700/75">
                        BDS, MDS · Chief Dental Surgeon
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 top-6 rounded-2xl bg-brand-900 px-4 py-3 text-white shadow-[0_24px_50px_-24px_rgba(30,10,70,0.8)] sm:-right-5">
                <p className="font-display text-[26px] leading-none">10</p>
                <p className="mt-1 max-w-16 text-[7.5px] font-bold uppercase leading-tight tracking-[0.13em] text-brand-200/80">
                  Years in dental education
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
