import { useState } from 'react'
import { ArrowRight, Menu } from 'lucide-react'
import { Logo } from '@/components/ui'
import { useScrollThreshold } from '@/hooks'
import { headerCta, primaryNav } from '@/data/navigation'
import { WaitlistButton } from '@/features/waitlist'
import { cn } from '@/utils/cn'
import HeaderNav from './HeaderNav'
import MobileMenu from './MobileMenu'

const SOLID_AFTER_PX = 24

/** @param {boolean} overlay float transparently over a dark hero until the page scrolls */
export default function Header({ overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrollThreshold(SOLID_AFTER_PX)

  return (
    <>
      <header
        className={cn(
          'top-0 z-50 text-white has-[[aria-expanded=true]]:bg-night transition-[background-color,box-shadow,backdrop-filter] duration-300',
          overlay ? 'fixed inset-x-0' : 'sticky',
          (!overlay || scrolled) &&
            'bg-[rgba(10,10,10,0.88)] shadow-[0_1px_0_rgba(200,164,92,0.28)] [backdrop-filter:saturate(140%)_blur(14px)]',
        )}
      >
        <div className="page grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-6 to-1024:flex">
          <Logo tone="light" />
          <HeaderNav items={primaryNav} />

          <div className="ml-auto flex items-center gap-4">
            <WaitlistButton variant="inverse" size="sm" prefill={headerCta.waitlist} className="to-480:hidden">
              {headerCta.label} <ArrowRight size={16} />
            </WaitlistButton>
            <button
              type="button"
              className="hidden text-white to-1024:grid"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={primaryNav} cta={headerCta} />
    </>
  )
}
