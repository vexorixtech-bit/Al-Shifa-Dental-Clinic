// import { whatsappHref } from '../data/clinic'
// import { WhatsAppIcon } from './icons'

// export default function WhatsAppFab() {
//   return (
//     <a
//       href={whatsappHref}
//       target="_blank"
//       rel="noreferrer"
//       aria-label="Chat with Al Shifa Dental Clinic on WhatsApp"
//       className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0e7a4d] p-3.5 text-white shadow-[0_18px_40px_-14px_rgba(14,122,77,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0a6340] sm:bottom-6 sm:right-6"
//     >
//       <WhatsAppIcon className="h-6 w-6" />
//       <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 sm:inline">
//         Chat on WhatsApp
//       </span>
//     </a>
//   )
// }


import { whatsappHref } from '../data/clinic'
import { WhatsAppIcon } from './icons'

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Al Shifa Dental Clinic on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0e7a4d] text-white shadow-[0_18px_40px_-14px_rgba(14,122,77,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0a6340] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
