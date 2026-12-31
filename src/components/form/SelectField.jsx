import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import FormField, { errorProps } from './FormField'

const toOption = (option) => (typeof option === 'string' ? { value: option, label: option } : option)

/**
 * @param {Array<string | {value: string, label: string}>} options
 * @param {string} placeholder shown as an empty, unselectable first option
 */
export default function SelectField({ id, label, error, options, placeholder, icon: Icon, className, ...selectProps }) {
  return (
    <FormField id={id} label={label} error={error} className={className}>
      <div className={cn('input-group', Icon && 'input-group--leading')}>
        {Icon && <Icon size={18} className="input-group__lead" aria-hidden="true" />}
        <select id={id} className="input input--select" {...errorProps(id, error)} {...selectProps}>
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
        <ChevronDown size={18} className="input-group__trail" aria-hidden="true" />
      </div>
    </FormField>
  )
}
