import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import FloatingMentorBar from './FloatingMentorBar.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)

  // Scroll to top + soft page-enter on every route change
  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(main.current, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' })
  }, [pathname])

  return (
    <>
      <Navbar />
      <main ref={main}>
        <Outlet />
      </main>
      <Footer />
      <FloatingMentorBar />
    </>
  )
}
