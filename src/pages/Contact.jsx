import { useRef, useState } from 'react'
import gsap from 'gsap'
import useReveal from '../hooks/useReveal.js'
import { brand, programs } from '../data/content.js'

const empty = { name: '', phone: '', email: '', course: '', mode: 'Offline' }

// Defined outside Contact so inputs keep focus while typing
function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  )
}

export default function Contact() {
  const root = useRef(null)
  const successRef = useRef(null)
  useReveal(root)

  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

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
      gsap.fromTo('form', { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' })
      return
    }
    // TODO: send `form` to your backend / Formspree / Google Sheet / WhatsApp here
    console.log('Lead:', form)
    setSent(true)
    requestAnimationFrame(() => gsap.from(successRef.current, { autoAlpha: 0, y: 20, duration: 0.6, ease: 'power3.out' }))
  }

  return (
    <div ref={root}>
      <section className="bg-ks-ice">
        <div className="container-ks py-20 sm:py-28">
          <h1 data-reveal className="max-w-3xl text-4xl sm:text-6xl">Let’s talk about <span className="text-ks-royal">your next step.</span></h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg text-ks-navy/70">Share a few details and our team will call you with course, batch and fee guidance.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-ks grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            {[
              ['Call us', brand.phone, `tel:${brand.phone.replace(/\s/g, '')}`],
              ['WhatsApp', 'Fastest way to reach us', `https://wa.me/${brand.whatsapp}?text=Hi%20Kontent%20Shala!`],
              ['Email', brand.email, `mailto:${brand.email}`],
            ].map(([t, v, href]) => (
              <a key={t} data-reveal href={href} className="block rounded-2xl border border-ks-royal/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-ks-royal/40 hover:shadow-soft">
                <p className="font-display font-semibold text-ks-royal">{t}</p>
                <p className="mt-1 text-ks-navy/70">{v}</p>
              </a>
            ))}
            <div data-reveal className="rounded-2xl bg-ks-mist p-6">
              <p className="font-display font-semibold text-ks-royal">Visit us</p>
              <p className="mt-1 text-ks-navy/70">{brand.address}</p>
              <p className="mt-1 text-sm text-ks-navy/60">{brand.hours}</p>
            </div>
            {brand.mapEmbed && (
              <iframe data-reveal title="Kontent Shala location" src={brand.mapEmbed} loading="lazy" className="h-64 w-full rounded-2xl border-0" />
            )}
          </div>

          <div data-reveal className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ks-royal/10 sm:p-9">
            {sent ? (
              <div ref={successRef} className="py-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ks-royal text-2xl text-white">✓</div>
                <h2 className="mt-5 text-2xl">Thank you, {form.name.split(' ')[0]}!</h2>
                <p className="mt-2 text-ks-navy/70">Our team will call you shortly. Your details stay private — no spam.</p>
                <button className="btn btn-ghost mt-6" onClick={() => { setForm(empty); setSent(false) }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <h2 className="text-2xl">Start your journey.</h2>
                <Field label="Full name" error={errors.name}><input className="input" placeholder="Your name" value={form.name} onChange={set('name')} /></Field>
                <Field label="Mobile number" error={errors.phone}><input className="input" inputMode="numeric" maxLength={10} placeholder="10-digit mobile" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} /></Field>
                <Field label="Email (optional)" error={errors.email}><input type="email" className="input" placeholder="you@example.com" value={form.email} onChange={set('email')} /></Field>
                <Field label="Course" error={errors.course}>
                  <select className="input" value={form.course} onChange={set('course')}>
                    <option value="">Select a course</option>
                    {programs.map((p) => <option key={p.name}>{p.name}</option>)}
                  </select>
                </Field>
                <fieldset>
                  <legend className="mb-1.5 text-sm font-semibold">Preferred mode</legend>
                  <div className="flex gap-3">
                    {['Offline', 'Online'].map((m) => (
                      <label key={m} className={`flex-1 cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-medium transition ${form.mode === m ? 'border-ks-royal bg-ks-royal text-white' : 'border-ks-royal/15 bg-ks-ice hover:border-ks-royal/50'}`}>
                        <input type="radio" name="mode" className="sr-only" checked={form.mode === m} onChange={() => setForm({ ...form, mode: m })} />{m}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <button className="btn btn-primary w-full" type="submit">Request a call back</button>
                <p className="text-center text-xs text-ks-navy/50">Your details stay private. No spam, only course guidance.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
