import {
  Activity, BadgeCheck, BatteryCharging, CalendarClock, ClipboardCheck, Cpu, Fuel, Gauge, GraduationCap, Handshake,
  History, MapPin, Recycle, Ship, Store, Tag, Truck, Users, Wrench,
} from 'lucide-react'
import { ROLE } from '@/data/waitlist'
import { contactPath, ROUTES, servicePath } from '@/router/paths'

const joinAsDriver = (interest) => ({ label: 'Join the waitlist', prefill: { role: ROLE.driver, interest } })
const partnerCta = { label: 'Partner with us', to: contactPath('partner') }

/**
 * Every service: `title` and `text` fill its card, the rest fills its own page at /services/<id>.
 * A service with `to` links to that page instead of having its own.
 * `cta` either opens the waitlist (`prefill`) or follows a link (`to`).
 */
const items = [
  {
    id: 'mechanic',
    icon: Wrench,
    title: 'Mechanic on demand',
    text: 'Certified mechanics at your location or a trusted workshop nearby.',
    headline: 'A certified mechanic, where you are',
    features: [
      { icon: BadgeCheck, title: 'Verified professionals', text: 'Every mechanic is background-checked and certified before joining.' },
      { icon: CalendarClock, title: 'On your schedule', text: 'Book a visit at a time that works for you.' },
      { icon: History, title: 'A record of every job', text: "Jobs, parts and receipts are saved to your vehicle's history." },
    ],
    cta: joinAsDriver('Mechanic visits'),
  },
  {
    id: 'towing',
    icon: Truck,
    title: 'Emergency towing',
    text: '24/7 towing, roadside recovery and fuel delivery.',
    headline: 'Stuck? Help is on the way',
    features: [
      { icon: Truck, title: 'Towing and recovery', text: 'Get your vehicle moved to a workshop, day or night.' },
      { icon: Fuel, title: 'Fuel delivery', text: 'Run out on the road? Have fuel brought to you.' },
      { icon: MapPin, title: 'Follow your help', text: 'Get matched with a tow truck nearby and track the job.' },
    ],
    cta: joinAsDriver('Emergency towing'),
  },
  {
    id: 'diagnostics',
    icon: Cpu,
    title: 'AI diagnostics',
    text: 'Understand what is wrong before anyone touches your car.',
    headline: 'Know what is wrong before you book',
    features: [
      { icon: Activity, title: 'See what needs attention', text: 'Find out what may be wrong with your vehicle.' },
      { icon: Gauge, title: 'Know how urgent it is', text: 'Decide whether to act now or plan a visit for later.' },
      { icon: Wrench, title: 'Go straight to a mechanic', text: 'Get guidance first, then book a verified professional.' },
    ],
    cta: joinAsDriver('Vehicle diagnostics'),
  },
  {
    id: 'parts',
    icon: Store,
    title: 'Spare parts marketplace',
    text: 'Genuine parts from verified suppliers, priced upfront.',
    headline: 'Genuine parts, without the guesswork',
    features: [
      { icon: BadgeCheck, title: 'Verified suppliers', text: 'Buy from suppliers that have been checked.' },
      { icon: Tag, title: 'Prices upfront', text: 'See what a part costs before you commit.' },
      { icon: History, title: 'Saved to your vehicle', text: 'Keep a record of the parts fitted to your car.' },
    ],
    cta: joinAsDriver('Spare parts'),
  },
  {
    id: 'learn',
    icon: GraduationCap,
    title: 'Autowave Learn',
    text: 'Practical, AI-assisted auto-engineering courses.',
    to: ROUTES.learn,
  },
  {
    id: 'ev',
    icon: BatteryCharging,
    title: 'EV & battery care',
    text: 'Diagnostics, refurbishment and battery health analytics.',
    headline: 'Look after the battery, go further',
    features: [
      { icon: Activity, title: 'Battery diagnostics', text: 'Find out what is affecting your battery.' },
      { icon: Gauge, title: 'Health analytics', text: 'Understand the condition of your battery over time.' },
      { icon: BatteryCharging, title: 'Refurbishment', text: 'Explore refurbishment with battery specialists.' },
    ],
    cta: joinAsDriver('EV & battery care'),
  },
  {
    id: 'battery-recycling',
    icon: Recycle,
    title: 'Battery recycling',
    text: 'Collection centres and lithium recovery partnerships.',
    headline: 'A responsible end for every battery',
    features: [
      { icon: MapPin, title: 'Collection centres', text: 'Places to hand over batteries that have reached the end of their life.' },
      { icon: Recycle, title: 'Lithium recovery', text: 'Partnerships that recover valuable materials for reuse.' },
      { icon: Handshake, title: 'Work with us', text: 'We are building this with recycling and battery partners.' },
    ],
    cta: partnerCta,
  },
  {
    id: 'marine-recycling',
    icon: Ship,
    title: 'Marine recycling',
    text: 'Responsible ship dismantling and scrap metal recovery.',
    headline: 'Giving old vessels a responsible end',
    features: [
      { icon: Ship, title: 'Ship dismantling', text: 'Taking end-of-life vessels apart responsibly.' },
      { icon: Recycle, title: 'Scrap metal recovery', text: 'Recovering metal so it can be used again.' },
      { icon: Handshake, title: 'Work with us', text: 'We are looking for partners across marine and metals.' },
    ],
    cta: partnerCta,
  },
  {
    id: 'fleets',
    icon: Users,
    title: 'Fleets & business',
    text: 'Fleet management, compliance tracking and priority recovery.',
    headline: 'Keep your whole fleet moving',
    features: [
      { icon: Users, title: 'Fleet management', text: 'Look after all your vehicles in one place.' },
      { icon: ClipboardCheck, title: 'Compliance tracking', text: 'Stay on top of what each vehicle needs.' },
      { icon: Truck, title: 'Priority recovery', text: 'Get priority when one of your vehicles is stranded.' },
    ],
    cta: { label: 'Talk to us', to: contactPath('fleet') },
  },
]

export const serviceItems = items.map((item) => ({ ...item, to: item.to ?? servicePath(item.id) }))
