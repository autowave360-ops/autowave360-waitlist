import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Drawer, Logo } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'

export default function MobileMenu({ open, onClose, items, cta }) {
  return (
    <Drawer open={open} onClose={onClose} label="Menu">
      <div className="mb-6 flex items-center justify-between">
        <Logo />
        <button
          type="button"
          className="text-ink [&_svg]:inline [&_svg]:align-baseline"
          aria-label="Close menu"
          onClick={onClose}
        >
          <X size={24} />
        </button>
      </div>

      <nav className="mb-6 flex flex-col" aria-label="Mobile">
        {items.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            className="border-b border-line py-4 text-left font-display text-[22px] font-medium aria-[current=page]:font-bold"
            onClick={onClose}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <WaitlistButton block prefill={cta.waitlist} onClick={onClose}>
        {cta.label}
      </WaitlistButton>
    </Drawer>
  )
}
