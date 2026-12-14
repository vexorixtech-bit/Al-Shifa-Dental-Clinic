import {
  CalendarCheck2,
  CalendarDays,
  Clock,
  Phone,
  Sun,
  Moon,
} from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { WhatsAppIcon, ToothMark } from '../components/icons'
import {
  getClinicStatus,
  visitingHours,
  whatsappHref,
} from '../data/clinic'

export default function VisitingHours() {
  const status = getClinicStatus()

  return (
    <section
      id="hours"
      className="relative isolate overflow-hidden bg-brand-950 py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-700/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-brand-800/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-16 text-white/[0.035]"
      >
        <ToothMark className="h-72 w-72 -rotate-12" />
      </div>

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              tone="light"
              label="Visiting Hours"
              title={
                <>
                  Plan your visit.{' '}
                  <span className="block italic text-brand-200">
                    We’ll make room.
                  </span>
                </>
              }
              description="Morning and evening appointments are available through the week. Call or message us to confirm a time that suits you."
            />

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Button
                href="tel:+919742376208"
                variant="light"
                size="md"
                icon={Phone}
                iconPosition="left"
              >
                97423 76208
              </Button>
              <Button
                href={whatsappHref}
                variant="outlineLight"
                size="md"
                icon={WhatsAppIcon}
                iconPosition="left"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp us
              </Button>
            </div>

            <div className="relative mt-9 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5">
              <img
                src="/images/reception.jpg"
                alt="Calm, modern reception area at a dental clinic"
                className="aspect-[16/9] w-full object-cover object-center opacity-90"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/85">
                  Al Shifa Dental Clinic · Hosur
                </p>
                <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {status.openNow ? 'Open now' : 'Open today'}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 backdrop-blur-sm sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="h-4 w-4 text-brand-300" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-100/80">
                    Clinic calendar
                  </p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Open today
                </span>
              </div>

              <div className="space-y-4">
                {visitingHours.map((entry, index) => {
                  const isPrimary = index === 0
                  return (
                    <div
                      key={entry.day}
                      className={`rounded-[1.5rem] p-5 sm:p-6 ${
                        isPrimary
                          ? 'bg-white text-brand-950 shadow-[0_24px_60px_-35px_rgba(0,0,0,0.6)]'
                          : 'border border-white/10 bg-white/[0.055] text-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`grid h-10 w-10 place-items-center rounded-2xl ${
                              isPrimary
                                ? 'bg-brand-100 text-brand-900'
                                : 'border border-white/10 bg-white/10 text-brand-200'
                            }`}
                          >
                            <CalendarCheck2
                              className="h-4.5 w-4.5"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <p className="font-display text-xl leading-none">
                              {entry.day}
                            </p>
                            <p
                              className={`mt-1.5 text-[9.5px] font-semibold ${
                                isPrimary
                                  ? 'text-brand-900/70'
                                  : 'text-brand-100/75'
                              }`}
                            >
                              {entry.note}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.13em] ${
                            isPrimary
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'border border-brand-300/20 bg-brand-300/10 text-brand-200'
                          }`}
                        >
                          {isPrimary ? 'Open' : 'Morning only'}
                        </span>
                      </div>

                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        <div
                          className={`rounded-full border px-4 py-2.5 ${
                            isPrimary
                              ? 'border-brand-900/5 bg-brand-50'
                              : 'border-white/10 bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Sun
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isPrimary ? 'text-brand-600' : 'text-brand-300'
                              }`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p
                                className={`text-[7.5px] font-bold uppercase tracking-[0.15em] ${
                                  isPrimary
                                    ? 'text-brand-900/70'
                                    : 'text-brand-100/70'
                                }`}
                              >
                                Morning
                              </p>
                              <p
                                className={`mt-0.5 truncate text-[11px] font-bold ${
                                  isPrimary ? 'text-brand-950' : 'text-white'
                                }`}
                              >
                                {entry.morning}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`rounded-full border px-4 py-2.5 ${
                            isPrimary
                              ? 'border-brand-900/5 bg-brand-50'
                              : 'border-white/10 bg-white/[0.03]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Moon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isPrimary ? 'text-brand-600' : 'text-brand-200/60'
                              }`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p
                                className={`text-[7.5px] font-bold uppercase tracking-[0.15em] ${
                                  isPrimary
                                    ? 'text-brand-900/70'
                                    : 'text-brand-100/70'
                                }`}
                              >
                                Evening
                              </p>
                              <p
                                className={`mt-0.5 truncate text-[11px] font-bold ${
                                  entry.evening
                                    ? isPrimary
                                      ? 'text-brand-950'
                                      : 'text-white'
                                    : isPrimary
                                      ? 'text-brand-900/70'
                                      : 'text-brand-100/70'
                                }`}
                              >
                                {entry.evening ?? 'Closed'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="mt-4 flex items-center justify-center gap-1.5 px-2 text-center text-[9.5px] leading-4 text-brand-100/70">
                <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                Appointments recommended. Please call ahead to confirm
                availability.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
