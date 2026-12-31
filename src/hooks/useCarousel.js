import { useCallback, useEffect, useRef, useState } from 'react'

const EDGE_TOLERANCE = 4
const PAGE_RATIO = 0.8

/**
 * State for a horizontally scrolling track.
 * Attach `trackRef` and `onScroll` to the scroll container; use `scrollPage(±1)` for arrows.
 */
export default function useCarousel() {
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ atStart: true, atEnd: false })

  const onScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const { scrollLeft, clientWidth, scrollWidth } = track
    setEdges({
      atStart: scrollLeft <= EDGE_TOLERANCE,
      atEnd: scrollLeft + clientWidth >= scrollWidth - EDGE_TOLERANCE,
    })
  }, [])

  useEffect(() => {
    onScroll()
    window.addEventListener('resize', onScroll)
    return () => window.removeEventListener('resize', onScroll)
  }, [onScroll])

  const scrollPage = (direction) => {
    const track = trackRef.current
    track?.scrollBy({ left: direction * track.clientWidth * PAGE_RATIO, behavior: 'smooth' })
  }

  return { trackRef, onScroll, scrollPage, ...edges }
}
