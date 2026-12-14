# Al Shifa Dental Clinic — Website Frontend

A complete, responsive frontend for **Al Shifa Dental Clinic**, Hosur, Tamil Nadu.

Built as an independent React + Vite + Tailwind CSS project. There is no backend, database, authentication or billing functionality.

## Tech stack

- React 19 (JavaScript / JSX)
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Lucide React icons
- Google Fonts: Cormorant Garamond (elegant display fallback) + Manrope (body)
- Local image assets in `public/images`

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local URL (normally `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project structure

```
frontend/
  public/
    favicon.svg
    images/
      hero.jpg
      dentist.jpg
      reception.jpg
      technology.jpg
      service-aligners.jpg
      service-crowns.jpg
      service-implants.jpg
      service-orthodontics.jpg
      service-tobacco.jpg
      service-whitening.jpg
  src/
    components/
      Button.jsx
      Footer.jsx
      Logo.jsx
      Navbar.jsx
      Reveal.jsx
      SectionHeading.jsx
      ServiceModal.jsx
      WhatsAppFab.jsx
      icons.jsx
    data/
      clinic.js
    sections/
      Hero.jsx
      AboutDentist.jsx
      Services.jsx
      Technology.jsx
      Reviews.jsx
      VisitingHours.jsx
      Contact.jsx
      MapSection.jsx
    App.jsx
    index.css
    main.jsx
  index.html
  package.json
  vite.config.js
```

## Implemented features

- Sticky responsive navbar with scroll-spy active links and a mobile menu.
- Hero with live “Open Today” status, appointment CTA and clinic photography.
- About Dr. Anisa with the supplied professional background and credentials.
- Six service cards, each with a purple title label and a working “More” modal.
- Service modal can pre-fill the contact form treatment and scroll to Contact.
- Advanced dentistry section with the supplied copy and digital dentistry imagery.
- Three clearly marked placeholder review cards (no invented reviews, names or ratings).
- Visiting hours for Monday–Saturday and Sunday.
- Contact form with client-side validation only, success state and a WhatsApp
  handoff containing the entered appointment details.
- Embedded Google Map plus “Get Directions” links using the clinic address.
- Footer with navigation, address, both phone numbers and copyright.
- Floating WhatsApp button and all WhatsApp CTAs linked to `9742376208`.
- Smooth anchor scrolling, reduced-motion support, responsive layouts.

## Tailwind CSS configuration

This project uses the Tailwind CSS v4 CSS-first configuration. There is no
`tailwind.config.js`.

- `@tailwindcss/vite` is registered in `vite.config.js`.
- Design tokens are declared in `src/index.css` inside `@theme`:
  - brand purple scale (`#2E1065` primary, `#EDE9FE` supporting lavender)
  - `mist` and `ink` neutrals
  - display and sans font stacks
  - soft shadows and animations
- Global font/body defaults and the small scroll-reveal class live in
  `src/index.css`; all component styling uses Tailwind utility classes.

The display stack is `Andalus, Cormorant Garamond, Georgia, serif`, giving
Windows users the requested Andalus-style headings and a webfont fallback
elsewhere.

## Clinic content

- **Clinic:** Al Shifa Dental Clinic
- **Dentist:** Dr. Anisa
- **Phone:** 9742376208 / 9629414394
- **WhatsApp:** 9742376208
- **Address:** 10/158-49, Old Bangalore Road, Opposite Vasanth & Co,
  Hosur – 635 109, Krishnagiri District, Tamil Nadu.
- **Hours:** Mon–Sat 10:00 AM – 1:00 PM and 5:00 PM – 8:00 PM;
  Sunday 10:00 AM – 1:00 PM.

## Images and placeholders

All photography is temporary stock imagery sourced from Pexels for design
previews. Replace these files with real photographs of the clinic and Dr. Anisa
before going live.

| File | Pexels photo |
| --- | --- |
| `hero.jpg` | [4269946](https://www.pexels.com/photo/woman-in-gray-scrub-suit-sitting-on-black-chair-4269946/) |
| `dentist.jpg` | [5355860](https://www.pexels.com/photo/female-dentist-in-white-uniform-5355860/) |
| `reception.jpg` | [6809645](https://www.pexels.com/photo/a-dental-clinic-reception-desk-6809645/) |
| `technology.jpg` | [9951392](https://www.pexels.com/photo/dentists-looking-at-teeth-model-on-the-computer-9951392/) |
| `service-implants.jpg` | [6502305](https://www.pexels.com/photo/close-up-shot-of-dental-implant-model-6502305/) |
| `service-aligners.jpg` | [3845985](https://www.pexels.com/photo/person-holding-clear-aligner-3845985/) |
| `service-orthodontics.jpg` | [6528909](https://www.pexels.com/photo/treating-of-a-teeth-with-braces-6528909/) |
| `service-crowns.jpg` | [6627279](https://www.pexels.com/photo/a-dentist-holding-a-dental-cast-6627279/) |
| `service-whitening.jpg` | [7800663](https://www.pexels.com/photo/a-dentist-holding-a-dental-shade-guide-7800663/) |
| `service-tobacco.jpg` | [6003783](https://www.pexels.com/photo/woman-in-red-white-and-black-plaid-shirt-covering-her-face-6003783/) |

Pexels images are free to use under the [Pexels licence](https://www.pexels.com/license/).

The review cards contain **placeholder copy only**. No patient testimonials,
names or ratings were invented.

## Notes / assets to supply

- Real clinic photographs and a portrait of Dr. Anisa.
- Verified patient reviews and any review-platform links.
- If a dedicated “Works” gallery is desired, supply case photographs. For now,
  the navbar “Works” link points to the Advanced Dentistry section.
- Optional social media or Google Business profile links (not provided, so not
  added).
- The form is intentionally frontend-only. It validates input and offers a
  prefilled WhatsApp message, but never stores or transmits data by itself.
