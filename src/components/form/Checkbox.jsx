import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'
import { FieldError, errorProps } from './FormField'

export default function Checkbox({ id, error, className, children, ...inputProps }) {
  return (
    <div className={cn('checkbox-field', className)}>
      <label className={cn('checkbox', error && 'checkbox--invalid')}>
        <input id={id} type="checkbox" className="checkbox__input" {...errorProps(id, error)} {...inputProps} />
        <span className="checkbox__box" aria-hidden="true">
          <Check size={14} strokeWidth={3} />
        </span>
        <span>{children}</span>
      </label>
      <FieldError id={id}>{error}</FieldError>
    </div>
  )
}
