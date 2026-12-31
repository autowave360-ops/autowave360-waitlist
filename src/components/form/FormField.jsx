import { CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'

export const errorId = (id) => `${id}-error`

// Accessibility attributes that link an input to its error message.
export const errorProps = (id, error) => ({
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? errorId(id) : undefined,
})

export const inputClass =
  'h-12 w-full rounded-base border-2 border-transparent bg-surface px-4 text-[16px] transition-colors placeholder:text-muted placeholder:opacity-100 hover:bg-surface-hover focus:border-ink focus:bg-white aria-invalid:border-danger'

export function FieldError({ id, className, children }) {
  if (!children) return null

  return (
    <p
      className={cn(
        'mt-1.5 flex animate-[rise_0.25s_var(--ease-soft)_both] items-center gap-1.5 text-[14px] text-danger',
        className,
      )}
      id={errorId(id)}
      role="alert"
    >
      <CircleAlert size={14} aria-hidden="true" />
      {children}
    </p>
  )
}

/** Label + control + error message. */
export default function FormField({ id, label, error, className, children }) {
  return (
    <div className={cn('mb-4', className)}>
      {label && (
        <label className="mb-2 block text-[15px] font-medium" htmlFor={id}>
          {label}
        </label>
      )}
      {children}
      <FieldError id={id}>{error}</FieldError>
    </div>
  )
}
