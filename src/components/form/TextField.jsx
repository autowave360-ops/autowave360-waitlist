import { cn } from '@/utils/cn'
import FormField, { errorProps, inputClass } from './FormField'

/** Text input with label, error message and an optional leading icon. */
export default function TextField({ id, label, error, icon: Icon, className, type = 'text', ...inputProps }) {
  return (
    <FormField id={id} label={label} error={error} className={className}>
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute top-1/2 left-4 -mt-[9px] text-ink"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          type={type}
          className={cn(inputClass, Icon && 'pl-[46px]')}
          {...errorProps(id, error)}
          {...inputProps}
        />
      </div>
    </FormField>
  )
}
