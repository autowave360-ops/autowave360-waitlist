import { cn } from '@/utils/cn'

/** Shared look of top-level nav items: a soft pill on hover, a small gold line under the current page. */
export const navItemClass = (active) =>
  cn(
    'relative inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium whitespace-nowrap transition-colors hover:bg-white/8 hover:text-white',
    'after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-gold after:transition-opacity',
    active ? 'text-white after:opacity-100' : 'text-white/80 after:opacity-0',
  )
