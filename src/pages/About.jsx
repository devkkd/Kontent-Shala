import { useRef } from 'react'
import useReveal from '../hooks/useReveal.js'
import SectionHeading from '../components/SectionHeading.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { values, mentors, stats } from '../data/content.js'

export default function About() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root}>
      <section className="bg-ks-ice">
        <div className="container-ks py-20 sm:py-28">
          <h1 data-reveal className="max-w-3xl text-4xl sm:text-6xl">You don’t need it all figured out. <span className="text-ks-royal">You just need to start.</span></h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-ks-navy/70">
            Maybe you’re finishing college. Maybe your job doesn’t feel like you. Or you have a business idea and no idea how to get it noticed. Kontent Shala is where questions are welcome, mistakes become lessons and someone helps you take the next step.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-ks grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="text-3xl sm:text-4xl">Our story</h2>
            <p className="mt-5 leading-relaxed text-ks-navy/70">
              {/* TODO: replace with the real founding story */}
              Kontent Shala started with a simple belief: the best way to learn marketing is by making it. So every concept here leads to an assignment, every assignment gets feedback, and every student leaves with a portfolio instead of just notes.
            </p>
            <p className="mt-4 leading-relaxed text-ks-navy/70">
              “Shala” means school — a place to practise, ask and grow. Confidence isn’t a prerequisite. It’s something we build together.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} data-reveal className="rounded-2xl bg-ks-royal p-6 text-white">
                <p className="font-display text-4xl font-bold">{s.value}{s.suffix}</p>
                <p className="mt-2 text-sm text-white/75">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ks-ice">
        <div className="container-ks">
          <SectionHeading title="How we teach" text="Three promises we make to every batch." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} data-reveal className="rounded-2xl bg-white p-8 shadow-sm">
                <h3 className="text-xl text-ks-royal">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ks-navy/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-ks">
          <SectionHeading title="Learn from people who’ve done the work" text="Experienced practitioners who guide you from your first prompt to your first campaign." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mentors.map((m, i) => (
              <div key={i} data-reveal className="group">
                <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-ks-mist font-display text-5xl font-bold text-ks-royal/40 transition duration-500 group-hover:bg-ks-royal group-hover:text-white/70">
                  {m.name.charAt(0)}
                </div>
                <h3 className="mt-4 text-lg">{m.name}</h3>
                <p className="text-sm text-ks-navy/60">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
