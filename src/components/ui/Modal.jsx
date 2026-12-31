import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useEscapeKey, useFocusTrap, useLockBodyScroll } from '@/hooks'
import { cn } from '@/utils/cn'
import './Modal.css'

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
    <div className={cn('modal', open && 'modal--open')} aria-hidden={!open} {...(!open && { inert: '' })}>
      <div className="modal__backdrop" onClick={onClose} />
      <div
        ref={dialogRef}
        className={cn('modal__dialog', className)}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
          <X size={22} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
