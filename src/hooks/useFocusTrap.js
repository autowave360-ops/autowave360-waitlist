import { useEffect } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * While active: moves focus into the container, keeps Tab cycling inside it,
 * and hands focus back to whatever had it before once released.
 */
export default function useFocusTrap(containerRef, active) {
  useEffect(() => {
    const container = containerRef.current
    if (!active || !container) return

    const previouslyFocused = document.activeElement
    container.focus({ preventScroll: true })

    const onKeyDown = (event) => {
      if (event.key !== 'Tab') return

      const focusable = [...container.querySelectorAll(FOCUSABLE)]
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable.at(-1)
      const current = document.activeElement

      if (event.shiftKey && (current === first || current === container)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [containerRef, active])
}
