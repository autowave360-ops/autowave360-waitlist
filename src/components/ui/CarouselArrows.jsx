import { ArrowLeft, ArrowRight } from 'lucide-react'
import './Carousel.css'

/** Prev / next circle buttons, usually wired to `useCarousel`. */
export default function CarouselArrows({ atStart, atEnd, onPrev, onNext }) {
  return (
    <div className="carousel-arrows">
      <button type="button" className="carousel-arrows__button" onClick={onPrev} disabled={atStart} aria-label="Previous">
        <ArrowLeft size={18} />
      </button>
      <button type="button" className="carousel-arrows__button" onClick={onNext} disabled={atEnd} aria-label="Next">
        <ArrowRight size={18} />
      </button>
    </div>
  )
}
