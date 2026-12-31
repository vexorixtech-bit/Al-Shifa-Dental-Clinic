export const clinic = {
  name: 'Al Shifa Dental Clinic',
  shortName: 'Al Shifa',
  city: 'Hosur',
  state: 'Tamil Nadu',
  phonePrimary: '9742376208',
  phoneSecondary: '9629414394',
  phonePrimaryDisplay: '97423 76208',
  phoneSecondaryDisplay: '96294 14394',
  whatsappNumber: '919742376208',
  whatsappMessage:
    'Hello Al Shifa Dental Clinic, I would like to book an appointment.',
  address: {
    line1: '10/158-49, Old Bangalore Road',
    line2: 'Opposite Vasanth & Co',
    line3: 'Hosur – 635 109',
    line4: 'Krishnagiri District, Tamil Nadu',
    full: '10/158-49, Old Bangalore Road, Opposite Vasanth & Co, Hosur – 635 109, Krishnagiri District, Tamil Nadu',
    mapQuery:
      'Al Shifa Dental Clinic, 10/158-49, Old Bangalore Road, Opposite Vasanth & Co, Hosur 635109, Krishnagiri District, Tamil Nadu',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#technology' },
  { label: 'Contact Us', href: '#contact' },
]

export const services = [
  {
    id: 'dental-implants',
    number: '01',
    title: 'Dental Implants',
    image: '/images/service-implants.jpg',
    alt: 'Detailed dental implant model used to explain tooth replacement',
    summary:
      'A stable, natural-looking way to replace missing teeth, planned around your bite and long-term oral health.',
    description:
      'Dental implants replace missing teeth with a stable, natural-looking solution. Planning begins with a full assessment of your teeth, gums and bone, followed by a treatment plan tailored to you.',
    points: [
      'Single or multiple missing teeth',
      'Planned around your oral health',
      'Restores comfort, function and confidence',
    ],
  },
  {
    id: 'clear-aligners',
    number: '02',
    title: 'Clear Aligners',
    image: '/images/service-aligners.jpg',
    alt: 'Hand holding a clear dental aligner in a bright clinic',
    summary:
      'Discreet, removable trays that gently guide your teeth into a more even position.',
    description:
      'Clear aligners gently guide teeth into position using a series of removable, transparent trays. They can be a discreet option for suitable cases and are planned with a digital scan.',
    points: [
      'Removable and transparent',
      'Digitally planned treatment',
      'Suitability assessed individually',
    ],
  },
  {
    id: 'orthodontic-treatments',
    number: '03',
    title: 'Orthodontic Treatments',
    image: '/images/service-orthodontics.jpg',
    alt: 'Dentist carrying out an orthodontic braces treatment',
    summary:
      'Personalised orthodontic care for crowding, spacing and bite concerns across ages.',
    description:
      'Braces and other orthodontic options help correct crowding, spacing and bite concerns. Every plan begins with a detailed assessment and a clear discussion of the options suitable for you.',
    points: [
      'Care for children and adults',
      'Crowding, spacing and bite correction',
      'Clear, personalised treatment planning',
    ],
  },
  {
    id: 'crowns-and-bridges',
    number: '04',
    title: 'Crowns and Bridges',
    image: '/images/service-crowns.jpg',
    alt: 'Dentist holding a dental cast while planning a crown or bridge',
    summary:
      'Restore the shape, strength and appearance of damaged or missing teeth.',
    description:
      'Crowns restore the shape and strength of a damaged tooth, while bridges replace one or more missing teeth. Treatment is planned to match the colour and function of your natural smile.',
    points: [
      'Strengthens damaged teeth',
      'Replaces missing teeth',
      'Shade-matched restorations',
    ],
  },
  {
    id: 'teeth-whitening',
    number: '05',
    title: 'Teeth Whitening',
    image: '/images/service-whitening.jpg',
    alt: 'Dentist matching a patient’s tooth shade before whitening',
    summary:
      'A brighter, fresher smile with a professional, enamel-conscious approach.',
    description:
      'Professional teeth whitening is planned around your enamel and sensitivity. Shade matching and a personalised approach help achieve a brighter, natural-looking result.',
    points: [
      'Professional shade assessment',
      'Personalised whitening plan',
      'Sensitivity considered at every step',
    ],
  },
  {
    id: 'tobacco-cessation',
    number: '06',
    title: 'Tobacco Cessation Clinic',
    image: '/images/service-tobacco.jpg',
    alt: 'Person holding up the word quit as a symbol of stopping tobacco use',
    summary:
      'Supportive, judgement-free guidance for patients who want to stop using tobacco.',
    description:
      'A supportive clinic for patients who want to stop using tobacco. We discuss how tobacco affects oral health, offer guidance and encourage healthier habits at a pace that works for you.',
    points: [
      'Confidential conversations',
      'Oral health screening',
      'Support without judgement',
    ],
  },
]

export const treatmentOptions = [
  'General Consultation',
  ...services.map((service) => service.title),
]

export const visitingHours = [
  {
    day: 'Monday – Saturday',
    morning: '10:00 AM – 1:00 PM',
    evening: '5:00 PM – 8:00 PM',
    note: 'Morning and evening appointments',
  },
  {
    day: 'Sunday',
    morning: '10:00 AM – 1:00 PM',
    evening: null,
    note: 'Morning appointments only',
  },
]

export const whatsappHref = `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(clinic.whatsappMessage)}`

// Google Maps "Share -> Embed a map" URL (exact generated iframe src for Al Shifa Dental Clinic, Hosur).
export const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3891.6558875781197!2d77.8239029!3d12.7358575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae7197a2951c33%3A0xc5ec1e6b46087a45!2sAl%20Shifa%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1798680763595!5m2!1sen!2sin'

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address.mapQuery)}`

export function buildWhatsAppHref(message = clinic.whatsappMessage) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/*
 * Frontend-only opening-status helper based on the clinic's published hours.
 * Morning: 10:00 AM – 1:00 PM every day.
 * Evening: 5:00 PM – 8:00 PM Monday to Saturday.
 */
export function getClinicStatus(date = new Date()) {
  const day = date.getDay()
  const minutes = date.getHours() * 60 + date.getMinutes()
  const morningOpen = minutes >= 600 && minutes < 780
  const eveningOpen = day !== 0 && minutes >= 1020 && minutes < 1200
  const openNow = morningOpen || eveningOpen

  let detail = 'Opens at 10:00 AM'
  if (openNow) {
    detail = morningOpen ? 'Open now · until 1:00 PM' : 'Open now · until 8:00 PM'
  } else if (minutes >= 1200 || (day === 0 && minutes >= 780)) {
    detail = 'Closed now · opens tomorrow at 10 AM'
  } else if (minutes >= 780 && minutes < 1020) {
    detail = 'Closed now · reopens at 5:00 PM'
  }

  return {
    openNow,
    detail,
    todayHours:
      day === 0
        ? '10:00 AM – 1:00 PM'
        : '10:00 AM – 1:00 PM · 5:00 PM – 8:00 PM',
  }
}
