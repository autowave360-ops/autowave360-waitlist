import { Link, useLocation } from 'react-router-dom'

/** Icon tile + label, with an optional description. Used in the desktop dropdown and the mobile menu. */
export default function MenuLink({ label, text, icon: Icon, to, onClick }) {
  const { pathname } = useLocation()
  const current = to === pathname

  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={current ? 'page' : undefined}
      className="group flex items-center gap-4 rounded-md py-2"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-surface-alt text-ink transition-colors group-hover:border-gold group-hover:bg-gold/12 group-hover:text-gold-deep group-aria-[current=page]:border-gold group-aria-[current=page]:text-gold-deep">
        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-[16px] leading-snug font-semibold text-ink">{label}</span>
        {text && <span className="block text-[14px] leading-snug text-muted">{text}</span>}
      </span>
    </Link>
  )
}
