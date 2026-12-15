import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { nav } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panel = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu slide-down
  useEffect(() => {
    if (!open || !panel.current) return
    gsap.fromTo(panel.current, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' })
    gsap.from(panel.current.querySelectorAll('a'), { autoAlpha: 0, x: -14, duration: 0.4, stagger: 0.06, delay: 0.08 })
  }, [open])

  const link = ({ isActive }) =>
    `relative py-1 font-display text-sm font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-ks-royal after:transition-transform after:duration-300 ${
      isActive ? 'text-ks-royal after:scale-x-100' : 'text-ks-navy/80 after:scale-x-0 hover:text-ks-royal hover:after:scale-x-100'
    }`

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? 'shadow-[0_8px_30px_-18px_rgba(10,30,158,.45)]' : 'border-b border-ks-royal/10'}`}>
      {/* Top announcement bar */}
      <div className="bg-ks-royal px-4 py-2 text-center text-xs font-medium text-white sm:text-[13px]">
        <div className="container-ks flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="text-white/95">Less theory. More doing. Your next chapter starts here.</span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/70 underline-offset-4 transition hover:decoration-white"
          >
            Try a free demo
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 11L11 5M6 5h5v5" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-ks flex h-[74px] items-center justify-between gap-4">
        <Link to="/" aria-label="Kontent Shala home" className="flex shrink-0 items-center">
          <img src="/logo.png" alt="Kontent Shala" className="h-auto w-24 object-contain " />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={link} end={n.to === '/'}>{n.label}</NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn-primary hidden rounded-lg px-5 py-2.5 md:inline-flex">
          <span>Book a Free Demo</span>
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
          </svg>
        </Link>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg text-ks-royal md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="relative block h-0.5 w-6 bg-current before:absolute before:left-0 before:h-0.5 before:w-6 before:-translate-y-2 before:bg-current after:absolute after:left-0 after:h-0.5 after:w-6 after:translate-y-2 after:bg-current" />
        </button>
      </div>

      {open && (
        <div ref={panel} className="border-t border-ks-royal/10 bg-white md:hidden">
          <div className="container-ks flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `rounded-lg px-3 py-3 font-display font-medium ${isActive ? 'bg-ks-mist text-ks-royal' : ''}`}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary mt-2 rounded-lg">
              <span>Book a Free Demo</span>
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
