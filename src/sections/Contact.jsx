import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { forwardRef, useImperativeHandle, useState } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ToothMark, WhatsAppIcon } from '../components/icons'
import {
  buildWhatsAppHref,
  clinic,
  directionsUrl,
  treatmentOptions,
  whatsappHref,
} from '../data/clinic'

const emptyForm = {
  name: '',
  phone: '',
  date: '',
  treatment: '',
  message: '',
}

function getTodayISO() {
  const now = new Date()
  const offset = now.getTimezoneOffset() * 60000
  return new Date(now.getTime() - offset).toISOString().slice(0, 10)
}

function formatDisplayDate(value) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function validate(values) {
  const next = {}
  const name = values.name.trim()

  if (name.length < 2) {
    next.name = 'Please enter your name.'
  } else if (name.length > 60) {
    next.name = 'Please keep your name under 60 characters.'
  }

  const rawPhone = values.phone.replace(/[\s()-]/g, '')
  let phone = rawPhone
  if (phone.startsWith('+91')) phone = phone.slice(3)
  else if (phone.startsWith('91') && phone.length === 12) phone = phone.slice(2)

  if (!/^[6-9]\d{9}$/.test(phone)) {
    next.phone = 'Enter a valid 10-digit Indian mobile number.'
  }

  if (!values.date) {
    next.date = 'Please choose a preferred date.'
  } else {
    const chosen = new Date(`${values.date}T00:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (Number.isNaN(chosen.getTime())) {
      next.date = 'Please choose a valid date.'
    } else if (chosen < today) {
      next.date = 'Please choose today or a future date.'
    }
  }

  if (!values.treatment) {
    next.treatment = 'Please select a treatment or consultation.'
  }

  if (values.message.length > 500) {
    next.message = 'Please keep your message under 500 characters.'
  }

  return next
}

function Field({ id, label, error, optional = false, hint, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-1 text-[10.5px] font-bold text-brand-950"
      >
        {label}
        {optional ? (
          <span className="font-medium text-brand-900/65">(optional)</span>
        ) : (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1 text-[10.5px] font-medium leading-4 text-rose-600"
        >
          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[10px] text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

const Contact = forwardRef(function Contact(_props, ref) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)
  const today = getTodayISO()

  useImperativeHandle(
    ref,
    () => ({
      prefillTreatment(treatment) {
        setSubmitted(null)
        setForm((current) => ({ ...current, treatment }))
        setErrors((current) => ({ ...current, treatment: undefined }))
      },
    }),
    [],
  )

  const fieldClasses = (hasError) =>
    `w-full rounded-xl border bg-[#fbfaff] px-4 py-3 text-[13px] text-brand-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition placeholder:text-slate-500 focus:outline-none focus:ring-4 ${
      hasError
        ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
        : 'border-brand-900/10 focus:border-brand-500 focus:ring-brand-100'
    }`

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0]
      requestAnimationFrame(() => {
        document.getElementById(`contact-${firstField}`)?.focus()
      })
      return
    }

    const messageLines = [
      'Hello Al Shifa Dental Clinic, I would like to book an appointment.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Preferred date: ${formatDisplayDate(form.date)}`,
      `Treatment: ${form.treatment}`,
    ]
    if (form.message.trim()) messageLines.push(`Message: ${form.message.trim()}`)

    setSubmitted({
      firstName: form.name.trim().split(' ')[0],
      phone: form.phone.trim(),
      date: formatDisplayDate(form.date),
      treatment: form.treatment,
      whatsappHref: buildWhatsAppHref(messageLines.join('\n')),
    })
  }

  const resetForm = () => {
    setForm(emptyForm)
    setErrors({})
    setSubmitted(null)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand-50 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <Reveal>
          <SectionHeading
            align="center"
            label="Contact Us"
            title={
              <>
                Book your visit
                <span className="italic text-brand-700"> to Al Shifa.</span>
              </>
            }
            description="Send an appointment enquiry or reach us directly. We’ll help you find a time that works for you."
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:mt-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <Reveal>
            <div className="rounded-[2rem] border border-brand-900/10 bg-white p-5 shadow-[0_25px_70px_-50px_rgba(46,16,101,0.6)] sm:p-7 lg:p-8">
              {submitted ? (
                <div className="flex min-h-[540px] flex-col justify-center rounded-[1.5rem] bg-emerald-50/70 p-5 sm:p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-600/10">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-[2.1rem] leading-tight text-brand-950">
                    Thank you, {submitted.firstName}.
                  </h3>
                  <p className="mt-2.5 max-w-md text-[13px] leading-6 text-slate-600">
                    Your enquiry has been validated in the browser. Nothing was
                    sent to a server — to confirm your appointment, send these
                    details on WhatsApp or call the clinic.
                  </p>

                  <dl className="mt-5 space-y-2 rounded-2xl border border-emerald-700/10 bg-white p-4 text-[12px]">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-slate-500">Preferred date</dt>
                      <dd className="font-semibold text-brand-950">
                        {submitted.date}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-slate-500">Treatment</dt>
                      <dd className="text-right font-semibold text-brand-950">
                        {submitted.treatment}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-semibold text-brand-950">
                        {submitted.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={submitted.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0e7a4d] px-5 py-3.5 text-[12.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a6340]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Send details on WhatsApp
                    </a>
                    <a
                      href="tel:+919742376208"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-900/10 bg-white px-5 py-3.5 text-[12.5px] font-semibold text-brand-900 transition-colors hover:bg-brand-50"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call clinic
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 self-start text-[11px] font-semibold text-brand-900/70 underline decoration-brand-900/20 underline-offset-4 transition-colors hover:text-brand-900"
                  >
                    Make another enquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-900/[0.07] pb-5">
                    <div>
                      <h3 className="font-display text-[1.9rem] leading-none text-brand-950">
                        Appointment enquiry
                      </h3>
                      <p className="mt-2 text-[12px] text-slate-500">
                        Share a few details and we’ll help you find a time.
                      </p>
                    </div>
                    <span className="rounded-full bg-brand-50 px-3 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.14em] text-brand-800">
                      Frontend only
                    </span>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6"
                    aria-label="Appointment enquiry form"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        id="contact-name"
                        label="Patient Name"
                        error={errors.name}
                      >
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(event) =>
                            updateField('name', event.target.value)
                          }
                          autoComplete="name"
                          placeholder="Your full name"
                          maxLength={60}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? 'contact-name-error' : undefined
                          }
                          className={fieldClasses(Boolean(errors.name))}
                        />
                      </Field>

                      <Field
                        id="contact-phone"
                        label="Phone Number"
                        error={errors.phone}
                      >
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          value={form.phone}
                          onChange={(event) =>
                            updateField('phone', event.target.value)
                          }
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          maxLength={16}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'contact-phone-error' : undefined
                          }
                          className={fieldClasses(Boolean(errors.phone))}
                        />
                      </Field>

                      <Field
                        id="contact-date"
                        label="Preferred Date"
                        error={errors.date}
                      >
                        <input
                          id="contact-date"
                          name="date"
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={(event) =>
                            updateField('date', event.target.value)
                          }
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={
                            errors.date ? 'contact-date-error' : undefined
                          }
                          className={fieldClasses(Boolean(errors.date))}
                        />
                      </Field>

                      <Field
                        id="contact-treatment"
                        label="Treatment / Consultation"
                        error={errors.treatment}
                      >
                        <div className="relative">
                          <select
                            id="contact-treatment"
                            name="treatment"
                            value={form.treatment}
                            onChange={(event) =>
                              updateField('treatment', event.target.value)
                            }
                            aria-invalid={Boolean(errors.treatment)}
                            aria-describedby={
                              errors.treatment
                                ? 'contact-treatment-error'
                                : undefined
                            }
                            className={`${fieldClasses(
                              Boolean(errors.treatment),
                            )} appearance-none pr-10 ${
                              form.treatment ? '' : 'text-slate-500'
                            }`}
                          >
                            <option value="">Select a treatment</option>
                            {treatmentOptions.map((treatment) => (
                              <option key={treatment} value={treatment}>
                                {treatment}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-900/40"
                            aria-hidden="true"
                          />
                        </div>
                      </Field>
                    </div>

                    <div className="mt-4">
                      <Field
                        id="contact-message"
                        label="Message"
                        optional
                        error={errors.message}
                        hint="Tell us anything that would help us prepare for your visit."
                      >
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={(event) =>
                            updateField('message', event.target.value)
                          }
                          placeholder="Optional message"
                          maxLength={500}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message
                              ? 'contact-message-error'
                              : 'contact-message-hint'
                          }
                          className={`${fieldClasses(
                            Boolean(errors.message),
                          )} resize-none`}
                        />
                      </Field>
                      <p className="mt-1 text-right text-[9.5px] text-slate-500">
                        {form.message.length}/500
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-[13px] font-semibold text-white shadow-[0_16px_35px_-18px_rgba(46,16,101,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-800"
                    >
                      Submit Enquiry
                      <Send
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <p className="mt-3 text-center text-[9.5px] leading-4 text-slate-500">
                      No data is stored or sent to a server. To confirm an
                      appointment, call or WhatsApp the clinic after submitting.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-900 p-6 text-white shadow-[0_30px_80px_-45px_rgba(30,10,70,0.9)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 text-white/[0.055]"
              >
                <ToothMark className="h-52 w-52 rotate-12" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-brand-700/30 blur-3xl"
              />

              <div className="relative">
                <span className="flex items-center gap-3">
                  <span className="h-px w-7 bg-brand-300/60" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-brand-200">
                    Visit us
                  </span>
                </span>

                <h3 className="mt-4 font-display text-[2.2rem] leading-tight text-white">
                  Al Shifa Dental Clinic
                </h3>
                <p className="mt-2 text-[12px] leading-5 text-brand-100/60">
                  Gentle, personal dental care in the heart of Hosur.
                </p>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-brand-200">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="text-[12.5px] leading-6 text-brand-100/80">
                      <p>{clinic.address.line1}</p>
                      <p>{clinic.address.line2}</p>
                      <p>{clinic.address.line3}</p>
                      <p>{clinic.address.line4}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-brand-200">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <a
                        href={`tel:+91${clinic.phonePrimary}`}
                        className="block text-[13px] font-semibold text-white transition-colors hover:text-brand-200"
                      >
                        {clinic.phonePrimaryDisplay}
                      </a>
                      <a
                        href={`tel:+91${clinic.phoneSecondary}`}
                        className="block text-[13px] font-semibold text-white transition-colors hover:text-brand-200"
                      >
                        {clinic.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-brand-200">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="text-[11.5px] leading-5 text-brand-100/70">
                      <p>Monday – Saturday · 10 AM – 1 PM &amp; 5 – 8 PM</p>
                      <p>Sunday · 10 AM – 1 PM</p>
                    </div>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#0e7a4d] px-5 py-3.5 text-[12.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0a6340]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp the clinic
                </a>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-brand-200 transition-colors hover:text-white"
                >
                  Get directions on Google Maps
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-[1.5rem] border border-brand-900/10 bg-white p-5 shadow-[0_16px_45px_-38px_rgba(46,16,101,0.5)]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[12px] font-bold text-brand-950">
                  Prefer to speak with us?
                </p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  Call either number during visiting hours and our team will
                  help you find an appointment.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
})

export default Contact
