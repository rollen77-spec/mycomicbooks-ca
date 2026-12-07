import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { stockSections, stockSlug } from '../data/stockInventory.js'

const AUTOPLAY_MS = 3800
const GRADE_RE = /(CGC|graded|\bNM\b|\bVF|\bVG|\bFine\b|\bGood\b)/i

function describe(item) {
  const keyLine = item.bullets[0] ?? ''
  const grade = item.bullets.find((b) => GRADE_RE.test(b)) ?? ''
  const year = item.bullets.join(' ').match(/Dated:\s*\d{1,2}\/(\d{4})/)?.[1] ?? ''
  const isKey = /first appearance|1st appearance/i.test(keyLine)
  return {
    keyLine: keyLine.replace(/\.$/, ''),
    grade: grade.replace(/,.*$/, '').replace(/[()]/g, '').trim(),
    year,
    isKey,
    signed: /signed/i.test(item.bullets.join(' ')),
  }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return undefined
    const on = (e) => setReduced(e.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return reduced
}

/** Rotating cover-flow gallery of the books listed on /whats-in-stock. */
export function StockCarousel({ title, eyebrow, body }) {
  const navigate = useNavigate()
  const allItems = useMemo(() => stockSections.flatMap((s) => s.items).filter((i) => i.cover), [])
  const items = useMemo(() => allItems.filter((i) => !i.hideFromHomeGallery), [allItems])
  const total = allItems.length
  const count = items.length

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window))
  const reducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef(null)
  const touchX = useRef(null)

  const go = useCallback((next) => setActive(((next % count) + count) % count), [count])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const playing = !paused && inView && !reducedMotion
  useEffect(() => {
    if (!playing) return undefined
    const t = window.setTimeout(() => go(active + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [active, playing, go])

  if (count === 0) return null

  const current = items[active]
  const info = describe(current)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(active + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(active - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="stock-carousel relative isolate overflow-hidden bg-ink px-4 py-12 text-cream sm:px-6 sm:py-16"
      aria-roledescription="carousel"
      aria-label="Comics in stock"
    >
      {/* Comic-style backdrop: halftone dots + spotlight + speed lines */}
      <div className="stock-carousel-halftone pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="stock-carousel-burst pointer-events-none absolute left-1/2 top-[46%] -z-10 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-ink to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mx-auto mt-4 max-w-3xl px-1 font-display text-3xl leading-tight tracking-wide text-brand text-balance drop-shadow-[3px_3px_0_#c41e3a] sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {body ? (
            <p className="mx-auto mt-4 max-w-2xl text-base text-cream/80 sm:text-lg">
              {body.replace('{count}', String(total))}
            </p>
          ) : null}
        </header>

        {/* Stage */}
        <div
          className="stock-carousel-stage relative mx-auto mt-8 sm:mt-10"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX
            setPaused(true)
          }}
          onTouchEnd={(e) => {
            const start = touchX.current
            touchX.current = null
            setPaused(false)
            if (start == null) return
            const dx = e.changedTouches[0].clientX - start
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
          }}
          aria-label="Use the left and right arrow keys to browse covers"
        >
          {items.map((item, i) => {
            let offset = i - active
            if (offset > count / 2) offset -= count
            if (offset < -count / 2) offset += count
            const abs = Math.abs(offset)
            const visible = abs <= 3
            const isActive = offset === 0
            return (
              <button
                key={item.name}
                type="button"
                className="stock-carousel-card group"
                style={{
                  '--o': offset,
                  '--abs': abs,
                  zIndex: 20 - abs,
                  opacity: visible ? (abs === 3 ? 0 : 1) : 0,
                  pointerEvents: visible && abs < 3 ? 'auto' : 'none',
                }}
                tabIndex={isActive ? 0 : -1}
                aria-hidden={!isActive}
                aria-label={isActive ? `${item.name} — view it on the What's in Stock page` : `Show ${item.name}`}
                onClick={() => (isActive ? navigate(`/whats-in-stock#${stockSlug(item.name)}`) : go(i))}
              >
                <span className="stock-carousel-frame">
                  <img
                    src={item.cover}
                    alt={isActive ? `${item.name} cover photo` : ''}
                    className="h-full w-full object-cover object-center"
                    loading={abs <= 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                  <span className="stock-carousel-shade" aria-hidden="true" />
                  {isActive ? (
                    <span className="stock-carousel-hover" aria-hidden="true">
                      <span className="ui-btn-primary-sm shadow-lg">View details</span>
                    </span>
                  ) : null}
                </span>
                {isActive && info.isKey ? (
                  <span className="stock-carousel-badge" aria-hidden="true">
                    <span>Key</span>
                    <span>Issue!</span>
                  </span>
                ) : null}
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => go(active - 1)}
            className="stock-carousel-arrow left-0 sm:left-2 lg:left-6"
            aria-label="Previous comic"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            className="stock-carousel-arrow right-0 sm:right-2 lg:right-6"
            aria-label="Next comic"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Caption for the cover in front */}
        <div className="mx-auto mt-6 max-w-xl text-center" aria-live="polite" aria-atomic="true">
          <p className="font-display text-2xl tracking-wide text-cream sm:text-3xl">{current.name}</p>
          <p className="mt-1 text-base text-cream/75 sm:text-lg">{info.keyLine}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide">
            {info.grade ? (
              <span className="rounded-md border border-brand/40 bg-brand/15 px-2.5 py-1 text-brand">{info.grade}</span>
            ) : null}
            {info.year ? (
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-cream/80">{info.year}</span>
            ) : null}
            {info.signed ? (
              <span className="rounded-md border border-red-500/50 bg-red-600/20 px-2.5 py-1 text-red-200">Signed</span>
            ) : null}
          </div>
        </div>

        {/* Progress / counter */}
        <div className="mx-auto mt-6 flex max-w-xs items-center gap-3 text-xs font-semibold tabular-nums tracking-wider text-cream/60">
          <span>{String(active + 1).padStart(2, '0')}</span>
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              key={`${active}-${playing}`}
              className={['absolute inset-y-0 left-0 rounded-full bg-brand', playing ? 'stock-carousel-progress' : ''].join(' ')}
              style={playing ? { animationDuration: `${AUTOPLAY_MS}ms` } : { width: `${((active + 1) / count) * 100}%` }}
            />
          </div>
          <span>{String(count).padStart(2, '0')}</span>
        </div>

        {/* Call to action */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link to="/whats-in-stock" className="stock-carousel-cta group w-full sm:w-auto">
            See all {total} comics in stock
            <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link to="/contact" className="ui-btn-ghost-light w-full justify-center sm:w-auto">
            Ask about pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
