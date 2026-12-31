import { BatteryCharging, Car, Cpu, GraduationCap, LayoutGrid, Store, Truck, Users, Wrench } from 'lucide-react'
import { ROUTES, servicePath } from '@/router/paths'

// An entry with `columns` becomes a wide dropdown on desktop and labelled groups in the mobile menu.
export const primaryNav = [
  {
    label: 'Products',
    columns: [
      {
        title: 'Services',
        items: [
          { label: 'Mechanic on demand', text: 'Certified mechanics, where you are', icon: Wrench, to: servicePath('mechanic') },
          { label: 'Emergency towing', text: 'Roadside recovery and fuel delivery', icon: Truck, to: servicePath('towing') },
          { label: 'AI diagnostics', text: 'Know what is wrong before you book', icon: Cpu, to: servicePath('diagnostics') },
          { label: 'Spare parts', text: 'Genuine parts, priced upfront', icon: Store, to: servicePath('parts') },
          { label: 'EV & battery care', text: 'Battery health and refurbishment', icon: BatteryCharging, to: servicePath('ev') },
        ],
      },
      {
        title: 'Built for',
        items: [
          { label: 'Car owners', text: 'Book trusted help on your schedule', icon: Car, to: ROUTES.carOwners },
          { label: 'Mechanics', text: 'Find steady work near you', icon: Users, to: ROUTES.mechanics },
          { label: 'Auto Learn', text: 'Build auto-engineering skills', icon: GraduationCap, to: ROUTES.learn },
          { label: 'All services', text: 'Explore everything Autowave does', icon: LayoutGrid, to: ROUTES.services },
        ],
      },
    ],
    promo: { title: 'Early access', text: 'Be first to use Autowave when we launch near you' },
    links: {
      title: 'Common questions',
      items: [
        { label: 'How are mechanics verified?', to: ROUTES.faq },
        { label: 'When does Autowave launch?', to: ROUTES.faq },
        { label: 'Is the waitlist free?', to: ROUTES.faq },
      ],
    },
  },
  { label: 'Use cases', to: ROUTES.useCases },
  { label: 'Pricing', to: ROUTES.pricing },
  { label: 'Blog', to: ROUTES.blog },
  { label: 'About', to: ROUTES.about },
  { label: 'Help center', to: ROUTES.help },
]

export const headerCta = { label: 'Join waitlist', waitlist: {} }
