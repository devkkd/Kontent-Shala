import { Link } from 'react-router-dom'
import Faq from './Faq.jsx'
import { brand, programGlance } from '../data/content.js'

function GlanceIcon({ name }) {
  const cls = 'h-4 w-4'
  switch (name) {
    case 'calendar':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      )
    case 'pin':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      )
    case 'users':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'briefcase':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 12h4" />
        </svg>
      )
  }
}

export default function FaqSection() {
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Kontent Shala! I have a question about the AI Digital Marketing course.')}`

  return (
    <section className="section bg-white">
      <div className="container-ks grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        {/* Sticky left column */}
        <div className="space-y-6 lg:sticky lg:top-28">
          <div data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-ks-mist px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-ks-royal">
              <span className="h-1.5 w-1.5 rounded-full bg-ks-blue" />
              Before You Decide
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-ks-navy sm:text-4xl">
              AI digital marketing course in Jaipur:{' '}
              <span className="text-ks-royal">FAQs.</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-ks-navy/70">
              Choosing an institute is a big step. Here are clear answers about the course, fees, training and placement support.
            </p>
          </div>

          {/* Program at a Glance card */}
          <div
            data-reveal
            className="rounded-2xl border border-ks-royal/15 bg-gradient-to-br from-ks-ice via-white to-ks-mist/45 p-6 shadow-[0_18px_45px_-22px_rgba(10,30,158,0.2)]"
          >
            <div className="mb-4 flex items-center gap-2.5 border-b border-ks-royal/10 pb-3.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ks-royal text-white">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </span>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-ks-royal">
                Program at a glance
              </p>
            </div>

            <ul className="divide-y divide-ks-royal/10">
              {programGlance.map((item) => (
                <li key={item.label} className="flex items-start gap-3.5 py-3 first:pt-1 last:pb-1">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-ks-royal shadow-sm ring-1 ring-ks-royal/10">
                    <GlanceIcon name={item.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ks-royal/80">{item.label}</p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-ks-navy">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp / Quick Question card */}
          <div
            data-reveal
            className="rounded-2xl border border-ks-royal/10 bg-white p-5 shadow-[0_16px_40px_-20px_rgba(10,18,71,0.18)]"
          >
            <div className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#25D366]/15 text-[#1CA650]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                  />
                </svg>
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ks-navy">Chat with us on WhatsApp</h3>
                <p className="mt-1 text-xs leading-relaxed text-ks-navy/65">
                  Fastest way to reach us — ask about courses, fees or batch timings during class hours.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn flex-1 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm text-white hover:-translate-y-0.5 hover:bg-[#1FB857]"
              >
                <span>Chat on WhatsApp</span>
              </a>
              <Link to="/contact" className="btn btn-ghost rounded-xl px-4 py-2.5 text-sm">
                Book Free Demo
              </Link>
            </div>
          </div>
        </div>

        {/* Right column: interactive animated FAQ stack */}
        <div data-reveal>
          <Faq maxWidth="w-full" />
        </div>
      </div>
    </section>
  )
}
