import { BatteryCharging, CalendarCheck, Cpu, GraduationCap, Store, Truck, Users, Wrench } from 'lucide-react'
import { ROUTES, servicePath } from '@/router/paths'

export const useCasesPage = {
  hero: {
    title: 'Real car problems, sorted',
    text: 'See how Autowave helps in the moments that matter, on the road, at home and in the workshop.',
  },
  groups: [
    {
      title: 'For car owners',
      items: [
        {
          icon: Truck,
          title: 'Stuck at the roadside',
          text: 'Request a tow truck, roadside recovery or fuel delivery, and follow help as it comes to you.',
          link: { label: 'Emergency towing', to: servicePath('towing') },
        },
        {
          icon: Cpu,
          title: 'A warning light comes on',
          text: 'Run a quick AI diagnostic to see what may be wrong and how urgent it is before you book.',
          link: { label: 'AI diagnostics', to: servicePath('diagnostics') },
        },
        {
          icon: CalendarCheck,
          title: 'Time for a service',
          text: 'Book a certified mechanic for a time that suits you, at your location or a nearby workshop.',
          link: { label: 'Mechanic on demand', to: servicePath('mechanic') },
        },
        {
          icon: Store,
          title: 'You need a genuine part',
          text: 'Find parts from verified suppliers and see the price upfront.',
          link: { label: 'Spare parts', to: servicePath('parts') },
        },
      ],
    },
    {
      title: 'For EVs, fleets and careers',
      items: [
        {
          icon: BatteryCharging,
          title: 'Your EV is losing range',
          text: 'Check battery health and explore refurbishment with battery specialists.',
          link: { label: 'EV & battery care', to: servicePath('ev') },
        },
        {
          icon: Wrench,
          title: 'You want steadier work',
          text: 'Get matched with customers nearby, pick the jobs you want and get paid in the app.',
          link: { label: 'For mechanics', to: ROUTES.mechanics },
        },
        {
          icon: Users,
          title: 'You run a fleet',
          text: 'Bring fleet management, compliance tracking and priority recovery together.',
          link: { label: 'Fleets & business', to: servicePath('fleets') },
        },
        {
          icon: GraduationCap,
          title: 'You are starting a career',
          text: 'Learn practical auto-engineering, from engine basics to EV systems.',
          link: { label: 'Explore Auto Learn', to: ROUTES.learn },
        },
      ],
    },
  ],
}
