import { cn } from '@/utils/cn'

/** @param {boolean} compact smaller number, for rows of stats on a dark panel */
export default function Stat({ value, label, compact = false }) {
  return (
    <div>
      <p
        className={cn(
          'mb-2 font-display leading-none font-medium',
          compact ? 'text-gold text-[clamp(32px,3.2vw,44px)]' : 'text-gold-deep text-[clamp(40px,4.4vw,52px)]',
        )}
      >
        {value}
      </p>
      <p className="max-w-[280px] text-[15px] opacity-75">{label}</p>
    </div>
  )
}
