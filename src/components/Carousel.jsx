import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon'

export default function Carousel({
  children,
  label,
  light = false,
  dots = false,
  hint = false,
  variant = 'split',
}) {
  const viewportRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const [dragging, setDragging] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(0)

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 })
    const count = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth))
    setPages(count)
    setPage(Math.min(count - 1, Math.round(el.scrollLeft / el.clientWidth)))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const scrollByPage = (dir) => {
    const el = viewportRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.82), behavior: 'smooth' })
  }

  const goToPage = (index) => {
    const el = viewportRef.current
    if (!el) return
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' })
  }

  const onPointerMove = (e) => {
    if (!drag.current.active) return
    const el = viewportRef.current
    if (!el) return
    const dx = e.clientX - drag.current.startX
    if (Math.abs(dx) > 6) drag.current.moved = true
    el.scrollLeft = drag.current.startScroll - dx
  }

  const onPointerUp = () => {
    if (!drag.current.active) return
    drag.current.active = false
    setDragging(false)
    if (viewportRef.current) viewportRef.current.style.scrollBehavior = ''
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerUp)
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return
    const el = viewportRef.current
    if (!el) return
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    }
    setDragging(true)
    el.style.scrollBehavior = 'auto'
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
  }

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      scrollByPage(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      scrollByPage(-1)
    }
  }

  return (
    <div className="carousel">
      <div
        ref={viewportRef}
        className={`carousel__viewport ${dragging ? 'is-dragging' : ''}`}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>

      <div
        className={`carousel__foot ${variant === 'center' ? 'carousel__foot--center' : ''}`.trim()}
      >
        {hint && (
          <p className="carousel__hint">
            <Icon name="drag" size={15} />
            Drag or swipe to explore
          </p>
        )}

        {dots && pages > 1 && (
          <div className="carousel__dots">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`carousel__dot ${i === page ? 'is-active' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === page ? 'true' : undefined}
                onClick={() => goToPage(i)}
              />
            ))}
          </div>
        )}

        <div className="carousel__controls">
          <button
            type="button"
            className={`carousel__btn ${light ? 'carousel__btn--light' : ''}`}
            aria-label="Previous"
            onClick={() => scrollByPage(-1)}
            disabled={edges.start}
          >
            <Icon name="chevronLeft" size={18} />
          </button>
          <button
            type="button"
            className={`carousel__btn ${light ? 'carousel__btn--light' : ''}`}
            aria-label="Next"
            onClick={() => scrollByPage(1)}
            disabled={edges.end}
          >
            <Icon name="chevronRight" size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
