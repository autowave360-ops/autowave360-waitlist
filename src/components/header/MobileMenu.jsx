import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Drawer, Logo } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'
import MenuLink from './MenuLink'

export default function MobileMenu({ open, onClose, items, cta }) {
  return (
    <Drawer open={open} onClose={onClose} label="Menu">
      <div className="mb-6 flex items-center justify-between">
        <Logo />
        <button type="button" className="text-ink" aria-label="Close menu" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      <nav className="mb-8 flex flex-col" aria-label="Mobile">
        {items.map((item) =>
          item.columns ? (
            item.columns.map((column) => <MenuGroup key={column.title} {...column} onNavigate={onClose} />)
          ) : (
            <NavLink
              key={item.label}
              to={item.to}
              className="border-b border-line py-4 font-display text-[20px] font-medium aria-[current=page]:font-bold"
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ),
        )}
      </nav>

      <WaitlistButton block prefill={cta.waitlist} onClick={onClose}>
        {cta.label}
      </WaitlistButton>
    </Drawer>
  )
}

function MenuGroup({ title, items, onNavigate }) {
  return (
    <div className="mb-4 border-b border-line pb-4">
      <p className="mb-1.5 text-[12px] font-semibold tracking-[0.12em] text-muted uppercase">{title}</p>
      <ul>
        {items.map(({ text, ...item }) => (
          <li key={item.label}>
            <MenuLink {...item} onClick={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  )
}
