import { useEffect, useRef, useState } from 'react'

/**
 * Tells a `position: sticky` element when it has actually stuck, so it can
 * shrink out of the way instead of parking a full-height panel over the page.
 *
 * Works off a zero-height sentinel rendered immediately above the sticky
 * element: shrink the viewport by the sticky offset and the sentinel stops
 * intersecting at exactly the moment the element pins.
 *
 * @param {number} offsetPx  the element's sticky top offset, in pixels
 * @returns {[import('react').RefObject<HTMLElement>, boolean]} sentinel ref, stuck
 */
export function useStuck(offsetPx = 0) {
  const sentinel = useRef(null)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const el = sentinel.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < offsetPx),
      { rootMargin: `-${offsetPx}px 0px 0px 0px`, threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [offsetPx])

  return [sentinel, stuck]
}
