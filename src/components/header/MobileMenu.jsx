import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Drawer, Logo } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'

export default function MobileMenu({ open, onClose, items, cta }) {
  return (
    <Drawer open={open} onClose={onClose} label="Menu">
      <div className="mobile-menu__top">
        <Logo />
        <button type="button" className="mobile-menu__close" aria-label="Close menu" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <nav className="mobile-menu__nav" aria-label="Mobile">
        {items.map(({ label, to }) => (
          <NavLink key={to} to={to} className="mobile-menu__link" onClick={onClose}>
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
