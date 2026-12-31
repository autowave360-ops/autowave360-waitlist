import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'
import './Stepper.css'

const stateOf = (index, current) => (index < current ? 'complete' : index === current ? 'current' : 'upcoming')

/**
 * Numbered progress indicator joined by a line.
 * @param {string[]} steps labels, in order
 * @param {number} current zero-based index; pass steps.length to mark everything complete
 */
export default function Stepper({ steps, current, className }) {
  return (
    <ol className={cn('stepper', className)} aria-label="Progress">
      {steps.map((label, index) => {
        const state = stateOf(index, current)

        return (
          <li
            key={label}
            className={cn('stepper__step', `stepper__step--${state}`)}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="stepper__dot">
              {state === 'complete' ? <Check size={18} strokeWidth={3} aria-label="Done" /> : index + 1}
            </span>
            <span className="stepper__label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}
