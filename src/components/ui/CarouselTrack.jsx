import { forwardRef } from 'react'
import './Carousel.css'

/** Snap-scrolling list. Pair with `useCarousel` for the ref, scroll handler and arrows. */
const CarouselTrack = forwardRef(function CarouselTrack(
  { items, renderItem, getKey = (_, index) => index, onScroll, label },
  ref,
) {
  return (
    <ul ref={ref} className="carousel-track" onScroll={onScroll} aria-label={label}>
      {items.map((item, index) => (
        <li key={getKey(item, index)} className="carousel-track__slide">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )
})

export default CarouselTrack
