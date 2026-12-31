import { LoaderCircle } from 'lucide-react'
import { cn } from '@/utils/cn'
import LinkOrButton from './LinkOrButton'
import './Button.css'

/**
 * Pill-shaped button that renders as a link when given `to` or `href`.
 * @param {'primary'|'secondary'|'inverse'|'outline'|'ghost-inverse'} variant
 *   primary: black · secondary: light grey · inverse: white (for dark backgrounds)
 *   outline: bordered · ghost-inverse: bordered white text (for dark backgrounds)
 * @param {'sm'|'md'|'lg'} size
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  loading = false,
  disabled,
  className,
  children,
  ...props
}) {
  return (
    <LinkOrButton
      className={cn(
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        block && 'btn--block',
        loading && 'btn--loading',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <LoaderCircle size={20} className="btn__spinner" aria-label="Loading" /> : children}
    </LinkOrButton>
  )
}
