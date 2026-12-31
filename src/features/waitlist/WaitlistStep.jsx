import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'

/**
 * One screen of the waitlist flow: heading, content and a footer with Back and the main action.
 * The heading takes focus when the step appears so screen readers announce the new question.
 */
export default function WaitlistStep({ icon, title, subtitle, onBack, action, children }) {
  const titleRef = useRef(null)

  // Only when moving between steps (focus was inside the dialog, or dropped to <body> as the
  // previous step unmounted). On first open the dialog itself takes focus.
  useEffect(() => {
    const title = titleRef.current
    const active = document.activeElement
    if (active === document.body || title?.closest('[role="dialog"]')?.contains(active)) {
      title.focus({ preventScroll: true })
    }
  }, [])

  return (
    <div className="waitlist-step">
      {icon && <span className="waitlist-step__icon">{icon}</span>}
      <h2 ref={titleRef} className="waitlist-step__title" tabIndex={-1}>
        {title}
      </h2>
      {subtitle && <p className="waitlist-step__subtitle">{subtitle}</p>}

      {children}

      <div className="waitlist-step__actions">
        {onBack && (
          <button type="button" className="waitlist-step__back" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" />
            Back
          </button>
        )}
        {action}
      </div>
    </div>
  )
}
