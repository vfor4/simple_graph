import { useEffect, useRef } from 'react'
import './ShareLink.css'

/** Time for the panel and section to settle (and an answer to unfold) before scrolling to the target. */
const SETTLE_MS = 420

/**
 * For the item a shared link points at: scrolls it into view once it has appeared, and gives it a class that
 * flashes it briefly (see ShareLink.css).
 */
export function useLinkTarget<T extends HTMLElement>(isTarget: boolean) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!isTarget) return
    const timer = window.setTimeout(() => ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }), SETTLE_MS)
    return () => window.clearTimeout(timer)
    // Only on arrival: the target never changes while this item is shown.
  }, [])
  return { ref, targetClass: isTarget ? ' is-link-target' : '' }
}
