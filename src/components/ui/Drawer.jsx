import { createPortal } from 'react-dom'
import { useEscapeKey, useLockBodyScroll } from '@/hooks'
import { cn } from '@/utils/cn'

const SIDES = {
  left: { panel: 'left-0', closed: '-translate-x-full' },
  right: { panel: 'right-0', closed: 'translate-x-full' },
}

/** Off-canvas panel. Stays mounted so it can animate in and out. */
export default function Drawer({ open, onClose, label, side = 'right', children }) {
  useEscapeKey(onClose, open)
  useLockBodyScroll(open)

  return createPortal(
    <div
      className={cn('fixed inset-0 z-100', open ? 'pointer-events-auto' : 'pointer-events-none')}
      aria-hidden={!open}
      {...(!open && { inert: '' })}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'absolute inset-y-0 w-[min(360px,88vw)] overflow-y-auto bg-white px-6 py-5 transition-transform duration-350 ease-soft',
          SIDES[side].panel,
          !open && SIDES[side].closed,
        )}
        aria-label={label}
      >
        {children}
      </aside>
    </div>,
    document.body,
  )
}
