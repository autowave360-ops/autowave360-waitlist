import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'
import { FieldError, errorProps } from './FormField'

export default function Checkbox({ id, error, className, children, ...inputProps }) {
  return (
    <div className={cn('mb-4', className)}>
      <label className="relative flex cursor-pointer gap-3 text-[15px] leading-[1.45] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">
        <input
          id={id}
          type="checkbox"
          className="peer absolute size-[22px] opacity-0"
          {...errorProps(id, error)}
          {...inputProps}
        />
        <span
          className={cn(
            'mt-px grid size-[22px] shrink-0 place-items-center rounded-sm border-2 bg-white text-white transition-colors',
            'peer-checked:bg-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
            '[&_svg]:scale-0 [&_svg]:transition-transform [&_svg]:ease-soft peer-checked:[&_svg]:scale-100',
            error ? 'border-danger' : 'border-ink',
          )}
          aria-hidden="true"
        >
          <Check size={14} strokeWidth={3} />
        </span>
        <span>{children}</span>
      </label>
      <FieldError id={id} className="ml-[34px]">
        {error}
      </FieldError>
    </div>
  )
}
