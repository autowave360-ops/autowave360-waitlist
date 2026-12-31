import { cn } from '@/utils/cn'
import './StatusPill.css'

/** @param {'solid'|'soft'|'muted'} tone emphasis level in a monochrome palette */
export default function StatusPill({ tone = 'soft', children }) {
  return <span className={cn('status-pill', `status-pill--${tone}`)}>{children}</span>
}
