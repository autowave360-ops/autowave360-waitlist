import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import LinkOrButton from './LinkOrButton'

/** Small uppercase pill above a headline. Becomes a link or button when given `to`, `href` or `onClick`. */
export default function Eyebrow({ withArrow = false, className, children, ...linkProps }) {
  const isInteractive = Boolean(linkProps.to || linkProps.href || linkProps.onClick)
  const Tag = isInteractive ? LinkOrButton : 'span'

  return (
    <Tag
      className={cn(
        'group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#ececec] px-7 text-[14px] font-semibold tracking-[0.12em] text-black uppercase',
        isInteractive && 'transition-colors hover:bg-white',
        className,
      )}
      {...linkProps}
    >
      {children}
      {withArrow && (
        <ArrowRight
          size={14}
          className="transition-transform ease-soft group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </Tag>
  )
}
