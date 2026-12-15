import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { tools } from '../data/content.js'

const TOOL_META = {
  ChatGPT: { category: 'AI & Prompts', kind: 'ai' },
  Claude: { category: 'AI & Prompts', kind: 'ai' },
  Gemini: { category: 'AI & Prompts', kind: 'ai' },
  Canva: { category: 'Design & Content', kind: 'design' },
  Figma: { category: 'UI & Visuals', kind: 'design' },
  Notion: { category: 'Content Ops', kind: 'design' },
  WordPress: { category: 'Websites', kind: 'web' },
  Elementor: { category: 'Landing Pages', kind: 'web' },
  Framer: { category: 'Interactive Web', kind: 'web' },
  Webflow: { category: 'No-Code Web', kind: 'web' },
  'Google Ads': { category: 'Search & Video Ads', kind: 'ads' },
  'Meta Ads': { category: 'Social Ads', kind: 'ads' },
  GA4: { category: 'Web Analytics', kind: 'analytics' },
  'Search Console': { category: 'SEO Tracking', kind: 'analytics' },
  Semrush: { category: 'SEO Research', kind: 'analytics' },
  Shopify: { category: 'E-Commerce', kind: 'web' },
  Mailchimp: { category: 'Email Marketing', kind: 'automation' },
  HubSpot: { category: 'CRM & Funnels', kind: 'automation' },
  Zapier: { category: 'Workflows', kind: 'automation' },
  Make: { category: 'AI Automation', kind: 'automation' },
}

function CategoryIcon({ kind }) {
  const cls = 'h-4 w-4'
  switch (kind) {
    case 'ai':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
        </svg>
      )
    case 'design':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l7-7 3 3-7 7-3-3Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
          <circle cx="11" cy="11" r="1.5" />
        </svg>
      )
    case 'web':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      )
    case 'ads':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 8.82a5 5 0 0 1 0 6.36M19 6a9 9 0 0 1 0 12" />
        </svg>
      )
    case 'analytics':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 16v-5M12 16V7M17 16v-8" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      )
  }
}

function ToolCard({ name }) {
  const meta = TOOL_META[name] || { category: 'Marketing Tool', kind: 'automation' }
  return (
    <div className="group flex shrink-0 items-center gap-3.5 rounded-2xl border border-ks-royal/10 bg-white px-4 py-3 shadow-[0_8px_24px_-14px_rgba(10,30,158,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-ks-royal/35 hover:shadow-soft">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ks-mist text-ks-royal transition-colors duration-300 group-hover:bg-ks-royal group-hover:text-white">
        <CategoryIcon kind={meta.kind} />
      </div>
      <div className="pr-1">
        <p className="whitespace-nowrap font-display text-sm font-semibold text-ks-navy">{name}</p>
        <p className="whitespace-nowrap text-[11px] font-medium text-ks-navy/55">{meta.category}</p>
      </div>
    </div>
  )
}

export default function ToolsMarquee() {
  const rowTopRef = useRef(null)
  const rowBottomRef = useRef(null)
  const tweens = useRef([])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t1 = gsap.to(rowTopRef.current, { xPercent: -50, duration: 42, ease: 'none', repeat: -1 })
    const t2 = gsap.fromTo(rowBottomRef.current, { xPercent: -50 }, { xPercent: 0, duration: 46, ease: 'none', repeat: -1 })
    tweens.current = [t1, t2]
    return () => {
      t1.kill()
      t2.kill()
    }
  }, [])

  const pause = () => tweens.current.forEach((t) => gsap.to(t, { timeScale: 0, duration: 0.35 }))
  const resume = () => tweens.current.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.35 }))

  const split = Math.ceil(tools.length / 2)
  const topRow = [...tools.slice(0, split), ...tools.slice(0, split)]
  const bottomRow = [...tools.slice(split), ...tools.slice(split)]

  return (
    <section className="relative overflow-hidden border-y border-ks-royal/10 bg-gradient-to-b from-ks-ice/80 via-white to-ks-ice/60 py-14 sm:py-16">
      <div className="container-ks mb-9 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-ks-mist px-3.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-ks-royal">
          <span className="h-1.5 w-1.5 rounded-full bg-ks-blue" />
          20+ Industry Platforms
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-ks-navy sm:text-3xl">
          Real platforms. <span className="text-ks-royal">Practical skills.</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ks-navy/65 sm:text-base">
          Learn the exact AI, design, advertising and analytics stack agencies use every day — on live assignments.
        </p>
      </div>

      <div className="relative space-y-4" onMouseEnter={pause} onMouseLeave={resume}>
        {/* Smooth edge fade masks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-28" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-28" />

        <div ref={rowTopRef} className="flex w-max gap-4">
          {topRow.map((tool, i) => (
            <ToolCard key={`top-${tool}-${i}`} name={tool} />
          ))}
        </div>

        <div ref={rowBottomRef} className="flex w-max gap-4">
          {bottomRow.map((tool, i) => (
            <ToolCard key={`bot-${tool}-${i}`} name={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}
