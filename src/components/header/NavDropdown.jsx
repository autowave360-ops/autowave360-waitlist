import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useEscapeKey } from '@/hooks'
import { cn } from '@/utils/cn'
import MegaMenu from './MegaMenu'
import { navItemClass } from './navItemClass'

// Forgives the pointer briefly slipping off on its way to the panel.
const CLOSE_DELAY_MS = 150

/**
 * Nav item that reveals a full-width panel below the header.
 * Opens on hover with a mouse, on press with touch or keyboard.
 */
export default function NavDropdown({ label, ...menu }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeTimer = useRef(null)
  const panelId = useId()
  const { pathname } = useLocation()
  const active = menu.columns.some(({ items }) => items.some(({ to }) => pathname.startsWith(to)))

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const closeOnEscape = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])
  useEscapeKey(closeOnEscape, open)

  const onPointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    setOpen(true)
  }

  const onPointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
  }

  return (
    // Not positioned, so the panel spans the header rather than this item.
    <div
      className="flex h-(--header-h) items-center"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={navItemClass(active)}
        aria-expanded={open}
        aria-controls={panelId}
        // A mouse has already opened the panel by hovering, so its click must not close it again.
        onClick={(event) => setOpen((current) => event.nativeEvent.pointerType === 'mouse' || !current)}
      >
        {label}
        <ChevronDown
          size={16}
          className={cn('transition-transform ease-soft', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className={cn(
          'absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto rounded-b-xl bg-white text-ink shadow-lg',
          '[transition:opacity_0.2s,translate_0.25s_var(--ease-soft),visibility_0.2s]',
          open ? 'visible opacity-100' : 'invisible -translate-y-1.5 opacity-0',
        )}
      >
        <MegaMenu {...menu} onNavigate={() => setOpen(false)} />
      </div>
    </div>
  )
}
