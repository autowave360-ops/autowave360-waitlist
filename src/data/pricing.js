import { ROLE } from '@/data/waitlist'
import { contactPath } from '@/router/paths'

// Service prices are not set yet, so this page only states what is already true. Add real prices here.
export const pricingPage = {
  hero: {
    title: 'Free to join today',
    text: 'Joining the waitlist costs nothing, and there is no obligation to use the app.',
  },
  plans: [
    {
      name: 'Car owners',
      text: 'For anyone who wants trusted help with their vehicle.',
      points: ['Early access when we launch near you', 'Verified mechanics and towing', 'Digital repair history'],
      cta: { label: 'Join as a car owner', prefill: { role: ROLE.driver } },
    },
    {
      name: 'Mechanics',
      text: 'For skilled mechanics ready to reach more customers.',
      points: ['Invitation to verification before launch', 'Job requests from nearby customers', 'Secure payment in the app'],
      cta: { label: 'Join as a mechanic', prefill: { role: ROLE.mechanic } },
    },
    {
      name: 'Learners',
      text: 'For anyone building a career in auto-engineering.',
      points: ['Early access to Autowave Learn', 'Practical, AI-assisted courses', 'Tracks from beginner to advanced'],
      cta: { label: 'Join as a learner', prefill: { role: ROLE.learner } },
    },
  ],
  price: { value: 'Free', note: 'to join the waitlist' },
  launch: {
    title: 'What will services cost?',
    subtitle: 'Prices for repairs, towing and courses will be shared when Autowave launches. For fleets, talk to us about what you need.',
    cta: { label: 'Talk to us', to: contactPath('fleet') },
  },
}
