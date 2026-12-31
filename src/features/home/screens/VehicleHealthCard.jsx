import { ArrowUp, Car } from 'lucide-react'
import { cn } from '@/utils/cn'

const CHART_WIDTH = 600
const CHART_HEIGHT = 200

// Maps values onto SVG coordinates, leaving a little headroom above and below.
function toPolyline(points) {
  const min = Math.min(...points) - 4
  const max = Math.max(...points) + 4
  const step = CHART_WIDTH / (points.length - 1)

  return points
    .map((value, index) => {
      const x = index * step
      const y = CHART_HEIGHT - ((value - min) / (max - min)) * CHART_HEIGHT
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

/** Illustration: vehicle health trend, styled like a stock chart. */
export default function VehicleHealthCard({ vehicle, score, change, note, ranges, activeRange, points }) {
  return (
    <div className="rounded-l-lg bg-white py-5 pl-5 text-ink" aria-hidden="true">
      <span className="mb-4 grid size-16 place-items-center rounded-full bg-black text-white">
        <Car size={28} />
      </span>
      <p className="text-[18px]">{vehicle}</p>
      <p className="mt-1 mb-1.5 font-display text-[28px] font-medium">{score}/100 health</p>
      <p className="flex items-center gap-1.5 text-[18px]">
        <ArrowUp size={16} /> {change}
      </p>
      <p className="mt-1 text-[15px] text-muted">{note}</p>

      <svg
        className="mt-6 mb-4 block h-[180px] w-full text-gold-deep"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        preserveAspectRatio="none"
      >
        <polyline
          points={toPolyline(points)}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex justify-center gap-2 pr-5">
        {ranges.map((range) => (
          <span
            key={range}
            className={cn(
              'grid h-13 min-w-13 place-items-center rounded-full text-[14px] font-semibold',
              range === activeRange ? 'bg-surface text-ink' : 'text-muted',
            )}
          >
            {range}
          </span>
        ))}
      </div>
    </div>
  )
}
