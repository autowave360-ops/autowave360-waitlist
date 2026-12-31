import { NavLink } from 'react-router-dom'
import NavDropdown from './NavDropdown'
import { navItemClass } from './navItemClass'

export default function HeaderNav({ items }) {
  return (
    <nav className="flex items-center gap-1 to-1024:hidden" aria-label="Primary">
      {items.map((item) =>
        item.columns ? (
          <NavDropdown key={item.label} {...item} />
        ) : (
          <NavLink key={item.label} to={item.to} className={({ isActive }) => navItemClass(isActive)}>
            {item.label}
          </NavLink>
        ),
      )}
    </nav>
  )
}
