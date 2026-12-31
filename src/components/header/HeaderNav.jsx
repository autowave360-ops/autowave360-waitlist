import { NavLink } from 'react-router-dom'

export default function HeaderNav({ items }) {
  return (
    <nav className="header-nav" aria-label="Primary">
      {items.map(({ label, to }) => (
        <NavLink key={to} to={to} className="header-nav__link">
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
