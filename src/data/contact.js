import { Handshake, LifeBuoy, Truck } from 'lucide-react'

export const contactPage = {
  hero: { title: 'Talk to us', text: 'Tell us what it is about, then choose how you would like to write to us.' },
  topicLabel: 'What is it about?',
  sendLabel: 'How would you like to write?',
  addressLabel: 'Or copy our email address',
}

// The id is used in links: /contact?topic=partner. The subject is filled in for the visitor.
export const contactTopics = [
  { id: 'support', label: 'Help and support', icon: LifeBuoy, subject: 'I need help with Autowave' },
  { id: 'partner', label: 'Partnerships', icon: Handshake, subject: 'Partnering with Autowave' },
  { id: 'fleet', label: 'Fleets & business', icon: Truck, subject: 'Autowave for my fleet or business' },
]
