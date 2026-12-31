import { useReveal } from '@/hooks'
import { cn } from '@/utils/cn'
import './Section.css'

/**
 * Full-width page band with a centered container, optional heading block and scroll-in animation.
 * @param {'default'|'muted'|'alt'} tone background color of the band
 * @param {'start'|'center'} align alignment of the heading block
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
  className,
  children,
}) {
  const ref = useReveal()
  const hasHead = eyebrow || title || subtitle || action

  return (
    <section id={id} className={cn('section', `section--${tone}`, rounded && 'section--rounded', className)}>
      <div ref={reveal ? ref : undefined} className={cn('container', reveal && 'reveal')}>
        {hasHead && (
          <div className={cn('section__head', `section__head--${align}`)}>
            <div>
              {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
              {title && <h2 className="section__title">{title}</h2>}
              {subtitle && <p className="section__subtitle">{subtitle}</p>}
            </div>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
