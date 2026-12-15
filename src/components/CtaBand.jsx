import { Link } from 'react-router-dom'
import { brand } from '../data/content.js'

export default function CtaBand({ bg = 'bg-ks-ice' }) {
  return (
    <section className={`section ${bg}`}>
      <div className="container-ks">
        <div data-reveal className="rounded-3xl bg-ks-navy px-8 py-14 text-center text-white sm:px-16">
          <h2 className="text-3xl sm:text-4xl">Come curious. Leave with clarity.</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">Not sure about fees or batch timings? Send us a question or come meet the team.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn bg-white text-ks-royal hover:-translate-y-0.5">Book a free demo</Link>
            <a href={`https://wa.me/${brand.whatsapp}?text=Hi%20Kontent%20Shala!`} className="btn border border-white/30 text-white hover:-translate-y-0.5 hover:bg-white/10">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
