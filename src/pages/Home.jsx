import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import Hero from '../components/Hero.jsx'
import Stats from '../components/Stats.jsx'
import ToolsMarquee from '../components/ToolsMarquee.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import GoogleReviews from '../components/GoogleReviews.jsx'
import FaqSection from '../components/FaqSection.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { services, path, why } from '../data/content.js'

const pathOutcomes = [
  'Guided module assignments',
  'Live agency briefs & reviews',
  'Portfolio, resume & mock interviews',
]

export default function Home() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root}>
      <Hero />
      <Stats />

      <section className="section">
        <div className="container-ks">
          <SectionHeading title="Skills you’ll learn. Work you’ll create." text="Less memorising, more making. Every module gives you something practical to try." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} data-reveal className="group rounded-2xl border border-ks-royal/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-ks-royal/40 hover:shadow-soft">
                <h3 className="text-xl text-ks-royal">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ks-navy/70">{s.text}</p>
                <p className="mt-5 text-sm font-medium text-ks-navy/50">{s.tools}</p>
              </article>
            ))}
          </div>
          <div data-reveal className="mt-10"><Link to="/services" className="btn btn-ghost">Explore all courses</Link></div>
        </div>
      </section>

      <ToolsMarquee />

      <section className="section bg-ks-ice">
        <div className="container-ks">
          <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-ks-mist px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-ks-royal">
                <span className="h-1.5 w-1.5 rounded-full bg-ks-blue" />
                6-Month Career Roadmap
              </span>
              <h2 className="mt-3 text-3xl font-bold text-ks-navy sm:text-4xl">
                Learn it in class. <span className="text-ks-royal">Put it to work.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ks-navy/70 sm:text-lg">
                One connected journey: learn the skills, practise them in an internship, prepare for your next step.
              </p>
            </div>
            <Link to="/services" className="btn btn-ghost w-fit shrink-0">
              <span>Explore curriculum</span>
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>

          <ol className="mt-12 grid gap-7 lg:grid-cols-3 lg:gap-8">
            {path.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                className="group relative flex flex-col rounded-2xl border border-ks-royal/10 bg-white p-7 shadow-[0_14px_35px_-18px_rgba(10,30,158,0.18)] transition duration-300 hover:-translate-y-1 hover:border-ks-royal/35 hover:shadow-soft sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ks-royal font-display text-sm font-bold text-white transition-colors group-hover:bg-ks-blue">
                    0{i + 1}
                  </span>
                  <span className="rounded-full bg-ks-mist px-3 py-1 font-display text-xs font-semibold text-ks-royal">
                    {p.when}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-ks-navy sm:text-2xl">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ks-navy/70">{p.text}</p>

                <div className="mt-6 flex items-center gap-2 border-t border-ks-royal/10 pt-4 text-xs font-semibold text-ks-royal">
                  <svg className="h-4 w-4 shrink-0 text-ks-blue" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 10.5l3.2 3.2L15 7" />
                  </svg>
                  <span>{pathOutcomes[i]}</span>
                </div>

                {i < path.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(100%+1rem)] top-1/2 z-10 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ks-royal shadow-sm ring-1 ring-ks-royal/15 lg:grid"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-ks grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading title="A better way to learn. A stronger way to begin." text="Practical skills, thoughtful mentorship and a learning space built around your progress." />
          <div className="grid gap-5 sm:grid-cols-2">
            {why.map((w) => (
              <div key={w.title} data-reveal className="rounded-2xl bg-ks-mist p-6">
                <h3 className="text-lg text-ks-royal">{w.title}</h3>
                <p className="mt-2 text-ks-navy/70">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews />

      <FaqSection />

      <CtaBand />
    </div>
  )
}
