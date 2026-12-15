import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { brand, programs } from '../data/content.js'

const emptyForm = { name: '', phone: '', email: '', course: '' }

function Field({ label, optional, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ks-navy sm:text-[13px]">
        {label}
        {optional && <span className="ml-1 font-normal text-ks-navy/50">(optional)</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export default function Hero() {
  const root = useRef(null)
  const successRef = useRef(null)

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  // Interactive preview state for the hero mentor video card
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [captions, setCaptions] = useState(true)
  const [progress, setProgress] = useState(28)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.h-line', { yPercent: 105, duration: 0.8, stagger: 0.1 })
        .from('.h-fade', { autoAlpha: 0, y: 18, duration: 0.65, stagger: 0.08 }, '-=0.45')
        .from('.h-card-right', { autoAlpha: 0, y: 24, duration: 0.75 }, '-=0.6')
    })
    return () => mm.revert()
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1.5))
    }, 250)
    return () => clearInterval(id)
  }, [playing])

  const setField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.course) e.course = 'Select a course'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      gsap.fromTo('.h-form', { x: -6 }, { x: 0, duration: 0.45, ease: 'elastic.out(1,0.3)' })
      return
    }
    console.log('Hero Lead:', form)
    setSent(true)
    requestAnimationFrame(() => {
      if (successRef.current) {
        gsap.from(successRef.current, { autoAlpha: 0, y: 16, duration: 0.55, ease: 'power3.out' })
      }
    })
  }

  return (
    <section ref={root} className="relative overflow-hidden bg-ks-ice">
      {/* Subtle classroom backdrop matching reference layout while staying inside Kontent Shala's ice/white palette */}
      <img
        src="/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-ks-ice/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ks-ice/80 to-transparent"
      />

      <div className="container-ks relative grid items-start gap-10 py-10 sm:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-16">
        {/* Left column: headline, copy & mentor video card */}
        <div>
          <p className="h-fade inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ks-royal">
            <svg className="h-4 w-4 shrink-0 text-ks-royal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>AI Digital Marketing Institute in Jaipur</span>
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-[52px]">
            <span className="block overflow-hidden">
              <span className="h-line block text-ks-navy">AI Digital Marketing</span>
            </span>
            <span className="block overflow-hidden">
              <span className="h-line block text-ks-royal">Course in Jaipur.</span>
            </span>
          </h1>

          <p className="h-fade mt-5 max-w-lg font-display text-lg font-medium leading-snug text-ks-navy sm:text-[21px]">
            Practical AI digital marketing training that leads to a career.
          </p>

          <p className="h-fade mt-3.5 max-w-lg text-[15px] leading-relaxed text-ks-navy/70">
            Still in college or looking for your first role? Learn SEO, Google Ads, Meta Ads and analytics with AI tools, real assignments and mentor feedback — and build work you can proudly show.
          </p>

          {/* Interactive mentor video card */}
          <div className="h-fade mt-7 max-w-[490px] overflow-hidden rounded-2xl border border-ks-royal/15 bg-ks-navy shadow-soft">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src="/mentor-video.jpg"
                alt="Kontent Shala mentor talking about practical career-ready training"
                className={`h-full w-full object-cover object-top transition duration-700 ${playing ? 'scale-[1.03]' : 'scale-100'}`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/60" />

              {/* Video top overlay bar */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-3.5 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1 shadow-sm">
                    <img src="/logo.png" alt="Kontent Shala" className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                      Success is not built in classrooms alone
                    </p>
                    <p className="truncate text-[11px] text-white/80">{brand.name}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 text-white">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute preview' : 'Mute preview'}
                    className="grid h-7 w-7 place-items-center rounded-md bg-black/25 transition hover:bg-black/45"
                  >
                    {muted ? (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5ZM23 9l-6 6M17 9l6 6" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H2v6h4l5 4V5ZM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
                      </svg>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptions((c) => !c)}
                    aria-label={captions ? 'Hide captions' : 'Show captions'}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-tight transition ${captions ? 'bg-white text-ks-navy' : 'bg-black/30 text-white hover:bg-black/50'}`}
                  >
                    CC
                  </button>
                  <div className="grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-white/90 p-0.5">
                    <img src="/logo.png" alt="" className="h-full w-full object-contain" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Center Play / Pause button */}
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause intro video' : 'Play intro video'}
                className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:scale-105 hover:bg-ks-royal"
              >
                {playing ? (
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg className="ml-0.5 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.14v14l11-7-11-7Z" />
                  </svg>
                )}
              </button>

              {/* Bottom caption & progress bar */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 pb-2.5">
                {captions && (
                  <p className="mx-auto mb-2 w-fit max-w-full rounded bg-black/65 px-2.5 py-1 text-center text-[11px] font-medium text-white backdrop-blur-sm">
                    {playing
                      ? '“Every module ends with a real campaign you can show in interviews.”'
                      : 'Watch how Kontent Shala blends AI workflows with live agency projects.'}
                  </p>
                )}
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
                  <div className="h-full rounded-full bg-ks-blue transition-all duration-200" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: elevated lead-capture card */}
        <div className="h-card-right rounded-2xl bg-white p-6 shadow-[0_24px_60px_-15px_rgba(10,18,71,0.16)] ring-1 ring-ks-royal/10 sm:p-8 lg:mt-4">
          {sent ? (
            <div ref={successRef} className="py-12 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ks-royal text-2xl text-white">✓</div>
              <h2 className="mt-5 font-display text-2xl font-bold text-ks-navy">
                Thank you, {form.name.split(' ')[0]}!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ks-navy/70">
                Our career counsellor will call you shortly with batch timings and fee details. No spam, ever.
              </p>
              <button
                type="button"
                className="btn btn-ghost mt-6"
                onClick={() => {
                  setForm(emptyForm)
                  setErrors({})
                  setSent(false)
                }}
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="h-form space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ks-royal">
                  Talk to a career counsellor
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-ks-navy sm:text-[28px]">
                  Start your journey.
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ks-navy/65">
                  Share a few details and our team will call you with course, batch and fee guidance.
                </p>
              </div>

              <Field label="Full name" error={errors.name}>
                <input
                  className="input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={setField('name')}
                />
              </Field>

              <Field label="Mobile number" error={errors.phone}>
                <input
                  className="input"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="10-digit mobile"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
                />
              </Field>

              <Field label="Email address" optional error={errors.email}>
                <input
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={setField('email')}
                />
              </Field>

              <Field label="Course" error={errors.course}>
                <select className="input" value={form.course} onChange={setField('course')}>
                  <option value="">Select a course</option>
                  {programs.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </Field>

              <button type="submit" className="btn btn-primary mt-1 w-full rounded-xl py-3.5 text-[15px]">
                <span>Request a Call Back</span>
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>

              <p className="pt-0.5 text-center text-xs text-ks-navy/50">
                Your details stay private. No spam, only course guidance.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
