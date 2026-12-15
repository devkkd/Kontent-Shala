import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Smooth scroll-reveal for everything marked with data-reveal inside `scope`.
 * Elements that enter together are staggered. Skipped for reduced-motion users.
 * Usage: const root = useRef(); useReveal(root); <main ref={root}> <div data-reveal/> </main>
 */
export default function useReveal(scope) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(scope)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 28 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.1, overwrite: true }),
      })
    })
    return () => mm.revert()
  }, [scope])
}
