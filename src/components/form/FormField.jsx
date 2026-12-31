import { CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'
import './form.css'

export const errorId = (id) => `${id}-error`

// Accessibility attributes that link an input to its error message.
export const errorProps = (id, error) => ({
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? errorId(id) : undefined,
})

export function FieldError({ id, children }) {
  if (!children) return null

  return (
    <p className="field__error" id={errorId(id)} role="alert">
      <CircleAlert size={14} aria-hidden="true" />
      {children}
    </p>
  )
}

/** Label + control + error message. */
export default function FormField({ id, label, error, className, children }) {
  return (
    <div className={cn('field', error && 'field--invalid', className)}>
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      )}
      {children}
      <FieldError id={id}>{error}</FieldError>
    </div>
  )
}
