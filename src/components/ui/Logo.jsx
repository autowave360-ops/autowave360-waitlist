import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/paths'
import { cn } from '@/utils/cn'
import './Logo.css'

/** The Autowave mark on its own. Inherits the current text color. */
export function LogoMark({ size = 28, className }) {
  return (
    <svg className={cn('logo-mark', className)} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="14" height="14" rx="2" fill="currentColor" />
      <path d="M17 15V3a2 2 0 0 1 2-2h0a12 12 0 0 1 12 12v0a2 2 0 0 1-2 2H17Z" fill="currentColor" />
      <path d="M15 17v12a2 2 0 0 1-2 2h0A12 12 0 0 1 1 19v0a2 2 0 0 1 2-2h12Z" fill="currentColor" />
      <rect x="17" y="17" width="14" height="14" rx="2" fill="currentColor" />
    </svg>
  )
}

/** @param {'dark'|'light'} tone dark text for light backgrounds, light text for dark ones */
export default function Logo({ tone = 'dark', className }) {
  return (
    <Link to={ROUTES.home} className={cn('logo', `logo--${tone}`, className)} aria-label="Autowave home">
      <LogoMark />
      <span>Autowave</span>
    </Link>
  )
}
