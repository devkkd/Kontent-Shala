import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { faqs } from '../data/content.js'

const CATEGORIES = ['All', 'Curriculum & AI', 'Fees & Batches', 'Careers & Internship']

function Item({ index, q, a, category, open, onToggle }) {
  const bodyRef = useRef(null)
  const contentRef = useRef(null)
  const firstRender = useRef(true)

  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (firstRender.current) {
      firstRender.current = false
      gsap.set(el, { height: open ? 'auto' : 0, autoAlpha: open ? 1 : 0 })
      return
    }

    if (reduced) {
      gsap.set(el, { height: open ? 'auto' : 0, autoAlpha: open ? 1 : 0 })
      return
    }

    if (open) {
      gsap.killTweensOf(el)
      gsap.to(el, { height: 'auto', autoAlpha: 1, duration: 0.38, ease: 'power3.out' })
      if (contentRef.current) {
        gsap.fromTo(contentRef.current, { y: -6, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.32, delay: 0.06, ease: 'power2.out' })
      }
    } else {
      gsap.killTweensOf(el)
      gsap.to(el, { height: 0, autoAlpha: 0, duration: 0.3, ease: 'power2.inOut' })
    }
  }, [open])

  return (
    <div
      className={`faq-item rounded-2xl border transition-all duration-300 ${
        open
          ? 'border-ks-royal/35 bg-ks-ice/75 shadow-[0_16px_38px_-20px_rgba(10,30,158,0.28)]'
          : 'border-ks-royal/10 bg-white hover:border-ks-royal/30 hover:shadow-[0_10px_28px_-18px_rgba(10,30,158,0.2)]'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg font-display text-xs font-bold transition-colors duration-300 ${
              open ? 'bg-ks-royal text-white' : 'bg-ks-mist text-ks-royal'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <span className="block font-display text-[15px] font-semibold leading-snug text-ks-navy sm:text-base">
              {q}
            </span>
            {category && (
              <span className="mt-0.5 block text-[11px] font-medium text-ks-royal/70 sm:hidden">
                {category}
              </span>
            )}
          </div>
        </div>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
            open ? 'rotate-45 bg-ks-royal text-white' : 'bg-ks-mist text-ks-royal'
          }`}
          aria-hidden="true"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </button>

      <div ref={bodyRef} className="overflow-hidden" style={{ height: open ? 'auto' : 0 }}>
        <div ref={contentRef} className="px-5 pb-5 pl-16 pr-6 sm:px-6 sm:pb-6 sm:pl-[68px]">
          <p className="text-sm leading-relaxed text-ks-navy/75 sm:text-[15px]">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq({ maxWidth = 'max-w-3xl mx-auto' }) {
  const listRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [openIdx, setOpenIdx] = useState(0)

  const filtered = activeCategory === 'All' ? faqs : faqs.filter((f) => f.category === activeCategory)

  // Reset open item to first item on filter change and animate list in smoothly
  useEffect(() => {
    setOpenIdx(0)
    if (!listRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(
      listRef.current.querySelectorAll('.faq-item'),
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
    )
  }, [activeCategory])

  return (
    <div className={maxWidth}>
      {/* Category filter pills */}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQ topics">
        {CATEGORIES.map((cat) => {
          const count = cat === 'All' ? faqs.length : faqs.filter((f) => f.category === cat).length
          const active = activeCategory === cat
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-200 ${
                active
                  ? 'bg-ks-royal text-white shadow-soft'
                  : 'border border-ks-royal/15 bg-white text-ks-navy/75 hover:border-ks-royal/40 hover:text-ks-royal'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-white/20 text-white' : 'bg-ks-mist text-ks-royal'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Accordion stack */}
      <div ref={listRef} className="space-y-3">
        {filtered.map((item, i) => (
          <Item
            key={item.q}
            index={i}
            {...item}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
          />
        ))}
      </div>
    </div>
  )
}
