import { brand } from '../data/content.js'

export default function FloatingMentorBar() {
  const telHref = `tel:${brand.phone.replace(/\s/g, '')}`
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Kontent Shala! I would like to know more about the AI Digital Marketing course.')}`

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-2xl bg-white p-2 pl-3.5 shadow-[0_18px_45px_-10px_rgba(10,18,71,0.22)] ring-1 ring-ks-royal/10 sm:bottom-6 sm:right-6 sm:gap-3.5 sm:p-2.5 sm:pl-4"
      role="complementary"
      aria-label="Talk to a mentor"
    >
      <div className="hidden pr-1 sm:block">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ks-navy/55">Talk to a mentor</p>
        <p className="font-display text-sm font-bold text-ks-navy">{brand.name}</p>
      </div>

      <a
        href={telHref}
        className="inline-flex items-center gap-2 rounded-xl bg-ks-royal px-3.5 py-2.5 font-display text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ks-blue sm:px-4 sm:text-sm"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
          />
        </svg>
        <span>Call Now</span>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-3.5 py-2.5 font-display text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1FB857] sm:px-4 sm:text-sm"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
          />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
