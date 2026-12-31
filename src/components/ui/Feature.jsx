import { cn } from '@/utils/cn'

/**
 * Icon + text block.
 * `inline`: icon in a black circle beside a title and description.
 * `stacked`: icon in a soft tile above the text.
 */
export default function Feature({ icon: Icon, title, text, variant = 'inline', className }) {
  const stacked = variant === 'stacked'

  return (
    <div className={cn('flex items-start', stacked ? 'flex-col gap-5' : 'gap-3.5', className)}>
      <span
        className={cn(
          'grid shrink-0 place-items-center',
          stacked
            ? 'size-14 rounded-md bg-gold/18 text-gold-deep group-data-[tone=muted]/section:bg-white'
            : 'size-10 rounded-full bg-black text-gold',
        )}
        aria-hidden="true"
      >
        <Icon size={stacked ? 26 : 18} strokeWidth={1.8} />
      </span>
      <div>
        {title && <h3 className="mb-1 font-body text-[17px] font-semibold">{title}</h3>}
        {text && <p className="text-[15px] leading-[1.55] text-muted">{text}</p>}
      </div>
    </div>
  )
}
