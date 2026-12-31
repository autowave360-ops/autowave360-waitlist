import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'
import { TikTokIcon } from '@/components/icons/BrandIcons'
import { ROLE } from '@/data/waitlist'
import { ROUTES } from '@/router/paths'

export const contactEmail = 'support@autowave.africa'

export const footerColumns = [
  {
    title: 'Products',
    links: [
      { label: 'Mechanic on demand', to: ROUTES.carOwners },
      { label: 'Emergency towing', to: ROUTES.services },
      { label: 'AI diagnostics', to: ROUTES.services },
      { label: 'Spare parts', to: ROUTES.services },
      { label: 'Autowave Learn', to: ROUTES.learn },
    ],
  },
  {
    title: 'Join',
    links: [
      { label: 'Car owners', waitlist: { role: ROLE.driver } },
      { label: 'Mechanics', waitlist: { role: ROLE.mechanic } },
      { label: 'Learners', waitlist: { role: ROLE.learner } },
      { label: 'Fleets & business', href: `mailto:${contactEmail}` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: ROUTES.about },
      { label: 'Partner with us', href: `mailto:${contactEmail}` },
      { label: 'FAQ', to: ROUTES.faq },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Privacy Policy', href: '#privacy' },
    ],
  },
]

export const launchMarkets = [
  { title: 'Nigeria', lines: ['Pilot launch', 'Mechanic onboarding and towing services'] },
  { title: 'Ghana', lines: ['Coming next'] },
  { title: 'Kenya', lines: ['Coming next'] },
  { title: 'South Africa', lines: ['Coming next'] },
]

export const supportContact = {
  title: 'Customer Support',
  lines: [`Email: ${contactEmail}`],
}

export const socialLinks = [
  { label: 'TikTok', icon: TikTokIcon, href: '#top' },
  { label: 'Instagram', icon: Instagram, href: '#top' },
  { label: 'LinkedIn', icon: Linkedin, href: '#top' },
  { label: 'Facebook', icon: Facebook, href: '#top' },
  { label: 'X', icon: Twitter, href: '#top' },
  { label: 'YouTube', icon: Youtube, href: '#top' },
]

export const copyright = `© ${new Date().getFullYear()} Autowave Technologies Ltd. All Rights Reserved.`

export const legalNote = 'Autowave is building Africa’s sustainable automotive and mobility ecosystem.'
