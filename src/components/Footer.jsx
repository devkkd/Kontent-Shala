import { Link } from 'react-router-dom'
import { brand, nav } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-ks-navy text-white">
      <div className="container-ks grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-white p-2">
            <img src="/logo.png" alt="Kontent Shala" className="h-12 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-white/70">{brand.tagline} Practical, mentor-led training that leads to a career.</p>
        </div>

        <div>
          <h4 className="mb-4 text-base">Explore</h4>
          <ul className="space-y-2 text-white/70">
            {nav.map((n) => (
              <li key={n.to}><Link className="transition hover:text-white" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-base">Say hello</h4>
          <ul className="space-y-2 text-white/70">
            <li><a className="hover:text-white" href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></li>
            <li><a className="hover:text-white" href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li>{brand.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  )
}
