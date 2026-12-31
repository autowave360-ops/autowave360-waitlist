import { cn } from '@/utils/cn'

const TONES = {
  solid: 'bg-black text-white',
  soft: 'bg-[#e9e9e9] text-ink',
  muted: 'text-subtle inset-ring inset-ring-line',
}

/** @param {'solid'|'soft'|'muted'} tone emphasis level in a monochrome palette */
export default function StatusPill({ tone = 'soft', children }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap',
        TONES[tone],
      )}
    >
      {children}
    </span>
  )
}
