import { ArrowUp, Car } from 'lucide-react'
import { cn } from '@/utils/cn'
import './VehicleHealthCard.css'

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
    <div className="health-card" aria-hidden="true">
      <span className="health-card__icon">
        <Car size={28} />
      </span>
      <p className="health-card__vehicle">{vehicle}</p>
      <p className="health-card__score">{score}/100 health</p>
      <p className="health-card__change">
        <ArrowUp size={16} /> {change}
      </p>
      <p className="health-card__note">{note}</p>

      <svg className="health-card__chart" viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`} preserveAspectRatio="none">
        <polyline points={toPolyline(points)} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>

      <div className="health-card__ranges">
        {ranges.map((range) => (
          <span key={range} className={cn(range === activeRange && 'is-active')}>
            {range}
          </span>
        ))}
      </div>
    </div>
  )
}
