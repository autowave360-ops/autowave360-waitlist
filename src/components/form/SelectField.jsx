import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import FormField, { errorProps, inputClass } from './FormField'

const toOption = (option) => (typeof option === 'string' ? { value: option, label: option } : option)

/**
 * @param {Array<string | {value: string, label: string}>} options
 * @param {string} placeholder shown as an empty, unselectable first option
 */
export default function SelectField({ id, label, error, options, placeholder, icon: Icon, className, ...selectProps }) {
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
        <select
          id={id}
          className={cn(inputClass, 'cursor-pointer appearance-none pr-12 invalid:text-muted', Icon && 'pl-[46px]')}
          {...errorProps(id, error)}
          {...selectProps}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map(toOption).map(({ value, label: optionLabel }) => (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          ))}
        </select>
        <ChevronDown
          size={18}
          className="pointer-events-none absolute top-1/2 right-4 -mt-[9px] text-ink"
          aria-hidden="true"
        />
      </div>
    </FormField>
  )
}
