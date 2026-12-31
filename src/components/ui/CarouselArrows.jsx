import { ArrowLeft, ArrowRight } from 'lucide-react'

/** Prev / next circle buttons, usually wired to `useCarousel`. */
export default function CarouselArrows({ atStart, atEnd, onPrev, onNext }) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        className="grid size-13 place-items-center rounded-full border border-ink text-ink transition-[background-color,color,opacity] not-disabled:hover:bg-black not-disabled:hover:text-white disabled:cursor-default disabled:border-line-strong disabled:text-line-strong"
        onClick={onPrev}
        disabled={atStart}
        aria-label="Previous"
      >
        <ArrowLeft size={18} />
      </button>
      <button
        type="button"
        className="grid size-13 place-items-center rounded-full border border-ink text-ink transition-[background-color,color,opacity] not-disabled:hover:bg-black not-disabled:hover:text-white disabled:cursor-default disabled:border-line-strong disabled:text-line-strong"
        onClick={onNext}
        disabled={atEnd}
        aria-label="Next"
      >
        <ArrowRight size={18} />
      </button>
    </div>
  )
}
