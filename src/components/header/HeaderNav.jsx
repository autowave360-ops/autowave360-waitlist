import { NavLink } from 'react-router-dom'

export default function HeaderNav({ items }) {
  return (
    <nav className="ml-auto flex items-center gap-8 to-1024:hidden" aria-label="Primary">
      {items.map(({ label, to }) => (
        <NavLink
          key={to}
          to={to}
          className="text-[17px] whitespace-nowrap text-white/90 decoration-2 underline-offset-8 transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline"
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
