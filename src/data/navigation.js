import { ROUTES } from '@/router/paths'

export const primaryNav = [
  { label: 'Services', to: ROUTES.services },
  { label: 'Car owners', to: ROUTES.carOwners },
  { label: 'Mechanics', to: ROUTES.mechanics },
  { label: 'Auto Learn', to: ROUTES.learn },
  { label: 'About', to: ROUTES.about },
  { label: 'FAQ', to: ROUTES.faq },
]

export const headerCta = { label: 'Join waitlist', waitlist: {} }
