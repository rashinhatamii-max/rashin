import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { heroStats } from '../data/content'

/* ---------------------------------------------------------------
   Scroll-controlled cinematic hero.

   The uploaded ASTACO film is never played: it stays paused and its
   currentTime is driven by the user's scroll position inside a
   sticky 300vh section. Scroll progress 0 → 1 maps to the whole
   timeline, in both directions, and freezes the moment scrolling
   stops. Seeking happens inside a single requestAnimationFrame loop,
   so React never re-renders on scroll.
   --------------------------------------------------------------- */

const DESKTOP_SRC = '/videos/astaco-hero.mp4'
const MOBILE_SRC = '/videos/astaco-hero-mobile.mp4'
const POSTER_SRC = '/images/hero-poster.jpg'
const FALLBACK_SRC = '/images/hero-port.jpg'
const FRAME = 1 / 24 // the film is 24 fps
/* The uploaded film opens with ~3s of the site's own hero (a screen
   recording that fades through a curtain), so the scrub timeline starts
   at the first clean cinematic frame to avoid doubling the hero copy. */
const START_TIME = 3

const clamp01 = (value) => (value < 0 ? 0 : value > 1 ? 1 : value)

const smoothstep = (edge0, edge1, value) => {
  const t = clamp01((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const pickSource = () => {
  if (typeof window === 'undefined') return DESKTOP_SRC
  return window.matchMedia('(max-width: 760px)').matches ? MOBILE_SRC : DESKTOP_SRC
}

export default function ScrollHero() {
  const wrapRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const contentRef = useRef(null)
  const statsRef = useRef(null)
  const hintRef = useRef(null)
  const veilRef = useRef(null)

  const [reduced, setReduced] = useState(prefersReducedMotion)
  const [src] = useState(pickSource)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  /* Follow the user's motion preference if it changes mid-session. */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  /* The film is never played — make sure nothing starts it. */
  useEffect(() => {
    const video = videoRef.current
    if (!video || reduced) return
    video.pause()
  }, [reduced, src])

  /* Scroll → timeline engine. */
  useEffect(() => {
    if (reduced || failed) return
    const wrap = wrapRef.current
    const stage = stageRef.current
    const video = videoRef.current
    if (!wrap || !stage || !video) return

    let rafId = 0
    let target = 0
    let eased = 0
    let lastTime = -1
    let lastPainted = -1
    let inView = true
    let disposed = false

    const paint = (progress) => {
      const fade = 1 - smoothstep(0, 0.4, progress)
      const content = contentRef.current
      if (content) {
        content.style.opacity = fade.toFixed(3)
        content.style.transform = `translate3d(0, ${(-progress * 64).toFixed(2)}px, 0)`
      }
      const stats = statsRef.current
      if (stats) stats.style.opacity = (1 - smoothstep(0.04, 0.4, progress)).toFixed(3)
      const hint = hintRef.current
      if (hint) hint.style.opacity = (1 - smoothstep(0, 0.08, progress)).toFixed(3)
      const veil = veilRef.current
      if (veil) veil.style.opacity = (1 - smoothstep(0, 0.55, progress) * 0.45).toFixed(3)
    }

    const readScroll = () => {
      const travel = wrap.offsetHeight - stage.offsetHeight
      if (travel <= 0) {
        target = 0
        return
      }
      target = clamp01(-wrap.getBoundingClientRect().top / travel)
    }

    const seek = (progress) => {
      const duration = video.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      if (video.readyState < 1) return
      const start = Math.min(START_TIME, Math.max(0, duration - FRAME * 1.5))
      const end = Math.max(start, duration - FRAME * 1.5)
      const time = start + progress * (end - start)
      if (lastTime >= 0 && Math.abs(time - lastTime) < FRAME * 0.4) return
      try {
        video.currentTime = time
        lastTime = time
      } catch {
        /* seeking can be refused before metadata is available */
      }
    }

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      if (disposed) return
      const diff = target - eased
      if (Math.abs(diff) > 0.0004) {
        eased += diff * 0.25
      } else {
        eased = target
      }
      if (Math.abs(eased - lastPainted) > 0.0002) {
        paint(eased)
        lastPainted = eased
      }
      if (inView) seek(eased)
    }

    const onScroll = () => readScroll()
    const onResize = () => {
      readScroll()
      paint(eased)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(stage)
    resizeObserver.observe(wrap)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) readScroll()
      },
      { rootMargin: '0px' }
    )
    intersectionObserver.observe(wrap)

    const onMetadata = () => {
      readScroll()
      seek(target)
    }
    video.addEventListener('loadedmetadata', onMetadata)
    if (video.readyState >= 1) onMetadata()

    /* Start from the real scroll position so a mid-page load never jumps. */
    readScroll()
    eased = target
    paint(eased)
    rafId = requestAnimationFrame(tick)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      video.removeEventListener('loadedmetadata', onMetadata)
    }
  }, [reduced, failed, src])

  const cinematic = !reduced && !failed

  return (
    <section
      ref={wrapRef}
      className={`hero-scroll ${cinematic ? '' : 'hero-scroll--static'}`}
      style={cinematic ? undefined : { height: 'auto' }}
    >
      <div ref={stageRef} className={`hero hero--cinematic ${cinematic ? '' : 'hero--static'}`}>
        <div className="hero__media">
          <img
            className="hero__poster"
            src={failed ? FALLBACK_SRC : POSTER_SRC}
            alt="ASTACO inspection engineer overlooking a container terminal at dusk"
            fetchpriority="high"
          />
          {cinematic && (
            <video
              ref={videoRef}
              className={`hero__video ${ready ? 'is-ready' : ''}`}
              src={src}
              poster={POSTER_SRC}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
              onLoadedMetadata={(event) => {
                const el = event.currentTarget
                el.currentTime = Math.min(START_TIME, Math.max(0, el.duration - FRAME * 1.5))
              }}
              onLoadedData={() => setReady(true)}
              onCanPlay={() => setReady(true)}
              onError={() => setFailed(true)}
            />
          )}
        </div>

        <div ref={veilRef} className="hero__veil" />

        <div ref={contentRef} className="hero__content">
          <span className="eyebrow eyebrow--light eyebrow--center hero__eyebrow">
            Independent inspection · since 2004
          </span>
          <h1>
            Independent Inspection
            <br />
            <span className="accent">&amp; Quality Assurance</span>
          </h1>
          <p className="hero__text">
            Reliable inspection, testing and technical assessment services for industrial
            equipment, cargo and international trade. Protecting quality, safety and
            confidence at every stage.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--gold" to="/contact">
              Request an Inspection
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link className="btn btn--ghost" to="/services">
              Explore Our Services
            </Link>
          </div>
        </div>

        <div ref={statsRef} className="hero__stats">
          <div className="container">
            <div className="hero__stats-inner">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="hero-stat__value">{stat.value}</div>
                  <div className="hero-stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {cinematic && !ready && (
          <div className="hero__hint" ref={hintRef} aria-hidden="true">
            <span>Scroll to explore</span>
            <span className="hero__hint-line" />
          </div>
        )}

        {cinematic && !ready && (
          <div className="hero__loader" role="status" aria-live="polite">
            <span className="hero__loader-ring" aria-hidden="true" />
            <span className="hero__loader-label">Loading film</span>
          </div>
        )}
      </div>
    </section>
  )
}
