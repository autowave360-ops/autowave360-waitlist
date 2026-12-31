import { createPortal } from 'react-dom'
import { useEscapeKey, useLockBodyScroll } from '@/hooks'
import { cn } from '@/utils/cn'
import './Drawer.css'

/** Off-canvas panel. Stays mounted so it can animate in and out. */
export default function Drawer({ open, onClose, label, side = 'right', children }) {
  useEscapeKey(onClose, open)
  useLockBodyScroll(open)

  return createPortal(
    <div
      className={cn('drawer', `drawer--${side}`, open && 'drawer--open')}
      aria-hidden={!open}
      {...(!open && { inert: '' })}
    >
      <div className="drawer__backdrop" onClick={onClose} />
      <aside className="drawer__panel" aria-label={label}>
        {children}
      </aside>
    </div>,
    document.body,
  )
}
