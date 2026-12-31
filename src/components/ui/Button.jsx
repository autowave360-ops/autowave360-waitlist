import { LoaderCircle } from 'lucide-react'
import { cn } from '@/utils/cn'
import LinkOrButton from './LinkOrButton'

const BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-full border font-semibold whitespace-nowrap ' +
  '[transition:background-color_0.2s,color_0.2s,border-color_0.2s,scale_0.15s_var(--ease-soft)] ' +
  'not-disabled:active:scale-[0.98] disabled:cursor-not-allowed ' +
  // A trailing icon nudges right on hover.
  '[&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:ease-soft ' +
  'not-disabled:hover:[&_svg:last-child:not(:first-child)]:translate-x-[3px]'

const SIZES = {
  sm: 'h-11 px-5 text-[15px]',
  md: 'h-13 px-6 text-[16px]',
  lg: 'h-14.5 px-7 text-[17px]',
}

const VARIANTS = {
  primary: 'border-transparent bg-black text-white not-disabled:hover:bg-brand-hover',
  secondary: 'border-transparent bg-surface text-ink not-disabled:hover:bg-surface-hover',
  inverse: 'border-black/20 bg-white text-black not-disabled:hover:bg-[#ececec]',
  gold: 'border-transparent bg-gold text-black not-disabled:hover:bg-[#e2c27c]',
  outline: 'border-black/20 bg-white text-ink not-disabled:hover:border-ink',
  'ghost-inverse': 'border-white/40 text-white not-disabled:hover:border-white not-disabled:hover:bg-white/8',
}

/**
 * Pill-shaped button that renders as a link when given `to` or `href`.
 * @param {'primary'|'secondary'|'gold'|'inverse'|'outline'|'ghost-inverse'} variant
 *   primary: black · secondary: light grey · inverse: white (for dark backgrounds)
 *   gold: the main action on a dark background, one per section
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
        BASE,
        SIZES[size],
        VARIANTS[variant],
        variant === 'primary' && !loading && 'disabled:bg-surface disabled:text-subtle',
        block && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <LoaderCircle size={20} className="animate-[spin_0.8s_linear_infinite]" aria-label="Loading" />
      ) : (
        children
      )}
    </LinkOrButton>
  )
}
