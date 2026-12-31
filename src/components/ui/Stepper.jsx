import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

const stateOf = (index, current) => (index < current ? 'complete' : index === current ? 'current' : 'upcoming')

/**
 * Numbered progress indicator joined by a line.
 * @param {string[]} steps labels, in order
 * @param {number} current zero-based index; pass steps.length to mark everything complete
 */
export default function Stepper({ steps, current, className }) {
  return (
    <ol
      className={cn('grid auto-cols-[1fr] grid-flow-col pl-10 [--dot:42px] to-600:[--dot:34px]', className)}
      aria-label="Progress"
    >
      {steps.map((label, index) => {
        const state = stateOf(index, current)
        const reached = state !== 'upcoming'

        return (
          <li
            key={label}
            className={cn(
              'relative flex flex-col items-center gap-2.5',
              // Connector to the next step, filled once this one is complete.
              'not-last:after:absolute not-last:after:top-[calc(var(--dot)/2-1px)] not-last:after:right-[calc(-50%+var(--dot)/2)] not-last:after:left-[calc(50%+var(--dot)/2)] not-last:after:h-0.5',
              'not-last:after:bg-line not-last:after:bg-linear-to-b not-last:after:from-black not-last:after:to-black not-last:after:bg-no-repeat not-last:after:transition-[background-size] not-last:after:duration-500 not-last:after:ease-soft',
              state === 'complete' ? 'not-last:after:bg-size-[100%_100%]' : 'not-last:after:bg-size-[0%_100%]',
            )}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span
              className={cn(
                'grid size-(--dot) place-items-center rounded-full border-[1.5px] text-[15px] font-semibold transition-colors duration-300',
                reached ? 'border-black bg-black text-white' : 'border-line bg-surface-alt text-subtle',
              )}
            >
              {state === 'complete' ? <Check size={18} strokeWidth={3} aria-label="Done" /> : index + 1}
            </span>
            <span
              className={cn(
                'text-[14px] transition-colors duration-300 to-600:text-[12px]',
                reached ? 'font-semibold text-ink' : 'font-medium text-subtle',
              )}
            >
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
