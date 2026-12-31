import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * One screen of the waitlist flow: heading, content and a footer with Back and the main action.
 * The heading takes focus when the step appears so screen readers announce the new question.
 * @param {boolean} compact less space above the footer, for steps that end in form fields
 */
export default function WaitlistStep({ icon, title, subtitle, onBack, action, compact = false, children }) {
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
    <div className="flex animate-[rise_0.45s_var(--ease-soft)_both] flex-col">
      {icon && (
        <span className="mb-6 grid size-16 animate-[pop_0.6s_var(--ease-soft)_0.1s_both] place-items-center rounded-full bg-black text-white">
          {icon}
        </span>
      )}
      <h2
        ref={titleRef}
        className="mb-3 text-[clamp(26px,3vw,34px)] leading-[1.15] font-bold tracking-[-0.02em] focus:outline-none"
        tabIndex={-1}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mb-8 text-[17px] leading-[1.55] text-muted [&_strong]:wrap-anywhere [&_strong]:text-ink">
          {subtitle}
        </p>
      )}

      {children}

      <div
        className={cn(
          'flex items-center justify-end gap-3 to-600:[&>:not([data-back])]:flex-1',
          compact ? 'mt-6' : 'mt-10',
        )}
      >
        {onBack && (
          <button
            type="button"
            data-back
            className="mr-auto inline-flex items-center gap-1.5 px-1 py-2 text-[15px] font-semibold text-muted transition-colors hover:text-ink"
            onClick={onBack}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back
          </button>
        )}
        {action}
      </div>
    </div>
  )
}
