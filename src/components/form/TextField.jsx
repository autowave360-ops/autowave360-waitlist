import { cn } from '@/utils/cn'
import FormField, { errorProps } from './FormField'

/** Text input with label, error message and an optional leading icon. */
export default function TextField({ id, label, error, icon: Icon, className, type = 'text', ...inputProps }) {
  return (
    <FormField id={id} label={label} error={error} className={className}>
      <div className={cn('input-group', Icon && 'input-group--leading')}>
        {Icon && <Icon size={18} className="input-group__lead" aria-hidden="true" />}
        <input id={id} type={type} className="input" {...errorProps(id, error)} {...inputProps} />
      </div>
    </FormField>
  )
}
