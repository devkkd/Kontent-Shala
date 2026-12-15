import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { brand, reviews, reviewsSummary } from '../data/content.js'

function GoogleIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
    </svg>
  )
}

function Stars({ size = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.172c.969 0 1.371 1.24.588 1.81l-3.376 2.452a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.375-2.452a1 1 0 0 0-1.176 0l-3.375 2.452c-.784.57-1.838-.196-1.539-1.118l1.286-3.966a1 1 0 0 0-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.172a1 1 0 0 0 .95-.69l1.29-3.967Z" />
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false)
  const limit = 140
  const isLong = review.text.length > limit
  const displayText = expanded || !isLong ? review.text : `${review.text.slice(0, limit).trim()}...`

  return (
    <article className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-ks-royal/10 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(10,30,158,0.16)] transition duration-300 hover:-translate-y-1 hover:border-ks-royal/30 hover:shadow-soft sm:w-[340px]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ks-royal font-display text-sm font-bold text-white">
              {review.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ks-navy">{review.name}</p>
              <p className="truncate text-xs text-ks-navy/55">{review.meta}</p>
            </div>
          </div>
          <GoogleIcon className="h-5 w-5 shrink-0" />
        </div>

        <div className="mt-4">
          <Stars />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ks-navy/75">
          {displayText}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-1.5 font-display text-xs font-semibold text-ks-royal transition hover:text-ks-blue"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      <div className="mt-5 flex items-center gap-1.5 border-t border-ks-royal/10 pt-3.5 text-xs text-ks-navy/55">
        <svg className="h-4 w-4 shrink-0 text-ks-royal/70" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m7 10.2 2 2 4-4.2" />
        </svg>
        <span>Posted on Google</span>
      </div>
    </article>
  )
}

export default function GoogleReviews() {
  const trackRef = useRef(null)
  const tweenRef = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    tweenRef.current = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 50,
      ease: 'none',
      repeat: -1,
    })
    return () => tweenRef.current?.kill()
  }, [])

  const pause = () => tweenRef.current && gsap.to(tweenRef.current, { timeScale: 0, duration: 0.4, ease: 'power2.out' })
  const resume = () => tweenRef.current && gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4, ease: 'power2.out' })

  const items = [...reviews, ...reviews]
  const hasExternalReviews = brand.googleReviewsUrl && brand.googleReviewsUrl !== '#'

  return (
    <section className="section overflow-hidden bg-ks-ice">
      <div className="container-ks">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left heading block */}
          <div data-reveal className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-ks-royal">
              Student reviews on Google
            </p>
            <h2 className="mt-2.5 text-3xl font-bold leading-tight text-ks-navy sm:text-4xl">
              The difference is in{' '}
              <span className="block text-ks-royal">how learning feels.</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-ks-navy/70">
              Real words from {brand.name} students, straight from our Google Business Profile.
            </p>
          </div>

          {/* Right rating summary card */}
          <div
            data-reveal
            className="w-full rounded-2xl border border-ks-royal/10 bg-white p-6 shadow-[0_20px_50px_-15px_rgba(10,18,71,0.14)] sm:w-auto sm:min-w-[350px]"
          >
            <div className="flex items-center gap-2.5">
              <GoogleIcon className="h-5 w-5" />
              <span className="font-display text-sm font-semibold text-ks-navy">Google Reviews</span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold leading-none text-ks-navy">
                {reviewsSummary.rating}
              </span>
              <Stars size="h-5 w-5" />
            </div>

            <p className="mt-2 text-xs text-ks-navy/60">{reviewsSummary.countText}</p>

            {hasExternalReviews ? (
              <a
                href={brand.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-5 w-full rounded-xl py-2.5 text-sm"
              >
                <span>Read More Reviews on Google</span>
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
                </svg>
              </a>
            ) : (
              <Link to="/contact" className="btn btn-primary mt-5 w-full rounded-xl py-2.5 text-sm">
                <span>Read More Reviews on Google</span>
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Smooth infinite reviews marquee */}
      <div
        className="relative mt-12 overflow-hidden"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-ks-ice to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-ks-ice to-transparent sm:w-28"
        />

        <div ref={trackRef} className="flex w-max gap-5 py-2">
          {items.map((review, i) => (
            <ReviewCard key={`${review.name}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}
