import { useReveal } from '@/hooks'
import { cn } from '@/utils/cn'

const TONES = { default: '', muted: 'bg-surface', alt: 'bg-surface-alt' }

/**
 * Full-width page band with a centered container, optional heading block and scroll-in animation.
 * @param {'default'|'muted'|'alt'} tone background color of the band
 * @param {'start'|'center'} align alignment of the heading block
 * @param {string} spacing vertical padding classes
 * @param {boolean} rounded rounds the corners of the full-width band
 */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  tone = 'default',
  align = 'start',
  rounded = false,
  reveal = true,
  spacing = 'py-24 to-760:py-16',
  className,
  children,
}) {
  const ref = useReveal()
  const centered = align === 'center'
  const hasHead = eyebrow || title || subtitle || action

  return (
    <section
      id={id}
      data-tone={tone}
      className={cn('group/section', spacing, TONES[tone], rounded && 'rounded-2xl', className)}
    >
      <div ref={reveal ? ref : undefined} className={cn('page', reveal && 'reveal')}>
        {hasHead && (
          <div
            className={cn(
              'mb-12 flex gap-6 to-760:mb-8 to-760:flex-col',
              centered ? 'items-start justify-center text-center to-760:items-center' : 'items-start justify-between',
            )}
          >
            <div>
              {eyebrow && <p className="mb-5 text-[18px] font-medium">{eyebrow}</p>}
              {title && (
                <h2 className="max-w-[720px] text-[clamp(34px,4.2vw,48px)] leading-[1.2] font-medium text-ink-soft">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p
                  className={cn(
                    'mt-6 text-[18px] leading-[1.6] to-760:mt-4 to-760:text-[16px]',
                    centered ? 'mx-auto max-w-[780px] text-muted' : 'max-w-[640px] text-ink-soft',
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
