import { cn } from '@/utils/cn'

const toOption = (option) => (typeof option === 'string' ? { value: option, label: option } : option)

/**
 * Row of pill-shaped options that behaves like a radio group (arrow keys included).
 * @param {Array<string|{value: string, label: string, icon?: React.ComponentType}>} options
 */
export default function ChoiceGroup({ name, label, options, value, onChange, className }) {
  return (
    <fieldset className={cn('flex min-w-0 flex-wrap gap-3', className)}>
      <legend className="sr-only">{label}</legend>
      {options.map(toOption).map(({ value: optionValue, label: optionLabel, icon: Icon }) => {
        const checked = value === optionValue

        return (
          <label
            key={optionValue}
            className={cn(
              'inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-full border-[1.5px] px-6 text-[16px] font-semibold select-none',
              '[transition:background-color_0.2s,border-color_0.2s,color_0.2s,scale_0.2s_var(--ease-soft)] active:scale-[0.97]',
              'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand',
              'to-600:min-h-[50px] to-600:px-5 to-600:text-[15px]',
              checked ? 'border-black bg-black text-white' : 'border-line bg-surface-alt hover:border-line-strong',
            )}
          >
            <input
              type="radio"
              className="sr-only"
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
