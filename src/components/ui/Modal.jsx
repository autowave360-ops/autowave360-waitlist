import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useEscapeKey, useFocusTrap, useLockBodyScroll } from '@/hooks'
import { cn } from '@/utils/cn'

/**
 * Centered dialog with a close button. Stays mounted so it can animate in and out;
 * while open, the page behind is locked and focus stays inside.
 */
export default function Modal({ open, onClose, label, className, children }) {
  const dialogRef = useRef(null)
  useEscapeKey(onClose, open)
  useLockBodyScroll(open)
  useFocusTrap(dialogRef, open)

  return createPortal(
    <div
      className={cn(
        'fixed inset-0 z-200 grid place-items-center p-4 to-600:items-end to-600:p-0',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
      {...(!open && { inert: '' })}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/55 backdrop-blur-[6px] transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        className={cn(
          'relative max-h-[calc(100dvh-32px)] w-[min(1180px,100%)] overflow-hidden rounded-xl bg-white shadow-lg focus:outline-none',
          '[transition:opacity_0.3s,translate_0.45s_var(--ease-soft),scale_0.45s_var(--ease-soft)]',
          // Phones: slides up as a bottom sheet.
          'to-600:max-h-[calc(100dvh-24px)] to-600:rounded-b-none',
          open ? 'opacity-100' : 'translate-y-6 scale-[0.98] opacity-0 to-600:translate-y-full to-600:scale-100',
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        <button
          type="button"
          className="absolute top-6 right-6 z-2 grid size-12 place-items-center rounded-full border-[1.5px] border-line bg-white text-ink-soft [transition:background-color_0.2s,rotate_0.3s_var(--ease-soft)] hover:rotate-90 hover:bg-surface to-600:top-4 to-600:right-4 to-600:size-10"
          aria-label="Close"
          onClick={onClose}
        >
          <X size={22} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
