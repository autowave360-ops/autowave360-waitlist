import { cn } from '@/utils/cn'
import './Feature.css'

/**
 * Icon + text block.
 * `inline`: icon in a black circle beside a title and description.
 * `stacked`: icon in a soft tile above the text.
 */
export default function Feature({ icon: Icon, title, text, variant = 'inline', className }) {
  return (
    <div className={cn('feature', `feature--${variant}`, className)}>
      <span className="feature__icon" aria-hidden="true">
        <Icon size={variant === 'stacked' ? 26 : 18} strokeWidth={1.8} />
      </span>
      <div>
        {title && <h3 className="feature__title">{title}</h3>}
        {text && <p className="feature__text">{text}</p>}
      </div>
    </div>
  )
}
