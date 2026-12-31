import { cn } from '@/utils/cn'
import './PhoneFrame.css'

/** Device mockup. Pass any screen as children. */
export default function PhoneFrame({ label, className, children }) {
  return (
    <div className={cn('phone-frame', className)} role="img" aria-label={label}>
      <div className="phone-frame__screen">
        <span className="phone-frame__notch" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
