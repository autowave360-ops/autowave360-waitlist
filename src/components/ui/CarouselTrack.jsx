import { forwardRef } from 'react'

/** Snap-scrolling list. Pair with `useCarousel` for the ref, scroll handler and arrows. */
const CarouselTrack = forwardRef(function CarouselTrack(
  { items, renderItem, getKey = (_, index) => index, onScroll, label },
  ref,
) {
  return (
    <ul
      ref={ref}
      className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%-(var(--per-view)-1)*12px)/var(--per-view))] grid-flow-col gap-3 overflow-x-auto scroll-smooth pt-1 pb-3 [--per-view:3.2] to-860:[--per-view:2.2] to-560:[--per-view:1.2]"
      onScroll={onScroll}
      aria-label={label}
    >
      {items.map((item, index) => (
        <li key={getKey(item, index)} className="snap-start">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )
})

export default CarouselTrack
