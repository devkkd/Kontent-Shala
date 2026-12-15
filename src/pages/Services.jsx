import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useReveal from '../hooks/useReveal.js'
import SectionHeading from '../components/SectionHeading.jsx'
import Faq from '../components/Faq.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { programs, services, path } from '../data/content.js'

export default function Services() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root}>
      <section className="bg-ks-ice">
        <div className="container-ks py-20 sm:py-28">
          <h1 data-reveal className="max-w-3xl text-4xl sm:text-6xl">Courses built around <span className="text-ks-royal">practice.</span></h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-ks-navy/70">Pick a program, or tell us where you are and we’ll help you choose. No marketing background needed.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-ks grid gap-6 md:grid-cols-2">
          {programs.map((p, i) => (
            <article key={p.name} data-reveal className={`flex flex-col rounded-3xl p-8 transition duration-300 hover:-translate-y-1 ${i === 0 ? 'bg-ks-royal text-white shadow-soft' : 'border border-ks-royal/15 bg-white hover:shadow-soft'}`}>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? 'bg-white/15' : 'bg-ks-mist text-ks-royal'}`}>{p.tag}</span>
              <h2 className="mt-4 text-2xl">{p.name}</h2>
              <p className={`mt-1 text-sm ${i === 0 ? 'text-white/70' : 'text-ks-navy/60'}`}>{p.length}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? 'bg-white' : 'bg-ks-blue'}`} />{pt}</li>
                ))}
              </ul>
              <Link to="/contact" className={`btn mt-8 w-fit ${i === 0 ? 'bg-white text-ks-royal hover:-translate-y-0.5' : 'btn-primary'}`}>Ask about fees & batches</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section bg-ks-ice">
        <div className="container-ks">
          <SectionHeading title="What you’ll practise" text="Six skill areas, each ending in work you can show." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} data-reveal className="rounded-2xl bg-white p-7 shadow-sm">
                <h3 className="text-xl text-ks-royal">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ks-navy/70">{s.text}</p>
                <p className="mt-5 text-sm font-medium text-ks-navy/50">{s.tools}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-ks">
          <SectionHeading title="Your learning path" />
          <ol className="mt-12 space-y-4">
            {path.map((p, i) => (
              <li key={p.title} data-reveal className="grid gap-4 rounded-2xl border border-ks-royal/10 p-6 sm:grid-cols-[56px_1fr_auto] sm:items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ks-royal font-display font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-1 text-ks-navy/70">{p.text}</p>
                </div>
                <span className="font-display text-sm font-semibold text-ks-blue">{p.when}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-ks-ice">
        <div className="container-ks">
          <SectionHeading align="center" title="Before you decide" text="Clear answers about the course, fees and placement support." />
          <div className="mt-12"><Faq /></div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
