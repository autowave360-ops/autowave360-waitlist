import { useState } from 'react'
import { ArrowRight, Menu } from 'lucide-react'
import { Logo } from '@/components/ui'
import { useScrollThreshold } from '@/hooks'
import { headerCta, primaryNav } from '@/data/navigation'
import { WaitlistButton } from '@/features/waitlist'
import { cn } from '@/utils/cn'
import HeaderNav from './HeaderNav'
import MobileMenu from './MobileMenu'
import './Header.css'

const SOLID_AFTER_PX = 24

/** @param {boolean} overlay float transparently over a dark hero until the page scrolls */
export default function Header({ overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrollThreshold(SOLID_AFTER_PX)

  return (
    <>
      <header className={cn('header', overlay && 'header--overlay', (!overlay || scrolled) && 'header--solid')}>
        <div className="container header__bar">
          <Logo tone="light" />
          <HeaderNav items={primaryNav} />

          <div className="header__actions">
            <WaitlistButton variant="inverse" size="sm" prefill={headerCta.waitlist} className="header__cta">
              {headerCta.label} <ArrowRight size={16} />
            </WaitlistButton>
            <button type="button" className="header__burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={primaryNav}
        cta={headerCta}
      />
    </>
  )
}
