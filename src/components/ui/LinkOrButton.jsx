import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

/**
 * Renders the right element for the destination:
 * `to` -> router <Link>, `href` -> <a>, otherwise a <button>.
 */
const LinkOrButton = forwardRef(function LinkOrButton({ to, href, type = 'button', ...props }, ref) {
  if (to) return <Link ref={ref} to={to} {...props} />
  if (href) return <a ref={ref} href={href} {...props} />
  return <button ref={ref} type={type} {...props} />
})

export default LinkOrButton
