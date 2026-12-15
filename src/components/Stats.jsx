import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stats } from '../data/content.js'

gsap.registerPlugin(ScrollTrigger)

export default function Stats() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return (el.textContent = end)
        const o = { v: 0 }
        gsap.to(o, {
          v: end, duration: 1.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = Math.round(o.v)),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-ks-royal text-white">
      <div className="container-ks grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-5xl font-bold">
              <span data-count={s.value}>0</span>{s.suffix}
            </p>
            <p className="mt-2 max-w-[16rem] text-white/75">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
