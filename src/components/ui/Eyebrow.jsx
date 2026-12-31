import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import LinkOrButton from './LinkOrButton'
import './Eyebrow.css'

/** Small uppercase pill above a headline. Becomes a link or button when given `to`, `href` or `onClick`. */
export default function Eyebrow({ withArrow = false, className, children, ...linkProps }) {
  const isInteractive = Boolean(linkProps.to || linkProps.href || linkProps.onClick)
  const Tag = isInteractive ? LinkOrButton : 'span'

  return (
    <Tag className={cn('eyebrow', isInteractive && 'eyebrow--link', className)} {...linkProps}>
      {children}
      {withArrow && <ArrowRight size={14} aria-hidden="true" />}
    </Tag>
  )
}
