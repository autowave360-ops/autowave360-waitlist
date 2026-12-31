import { cn } from '@/utils/cn'
import './form.css'

const toOption = (option) => (typeof option === 'string' ? { value: option, label: option } : option)

/**
 * Row of pill-shaped options that behaves like a radio group (arrow keys included).
 * @param {Array<string|{value: string, label: string, icon?: React.ComponentType}>} options
 */
export default function ChoiceGroup({ name, label, options, value, onChange, className }) {
  return (
    <fieldset className={cn('choice-group', className)}>
      <legend className="visually-hidden">{label}</legend>
      {options.map(toOption).map(({ value: optionValue, label: optionLabel, icon: Icon }) => {
        const checked = value === optionValue

        return (
          <label key={optionValue} className={cn('choice', checked && 'choice--checked')}>
            <input
              type="radio"
              className="visually-hidden"
              name={name}
              value={optionValue}
              checked={checked}
              onChange={() => onChange(optionValue)}
            />
            {Icon && <Icon size={20} aria-hidden="true" />}
            {optionLabel}
          </label>
        )
      })}
    </fieldset>
  )
}
