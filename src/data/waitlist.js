import { Car, GraduationCap, Wrench } from 'lucide-react'

export const ROLE = {
  driver: 'driver',
  mechanic: 'mechanic',
  learner: 'learner',
}

// Everything that changes per audience lives here, so the flow itself stays generic.
export const roles = {
  [ROLE.driver]: {
    icon: Car,
    name: 'Car owner',
    pitch: 'Perfect for anyone tired of searching for a mechanic they can trust.',
    interest: {
      label: 'What will you use Autowave for most?',
      hint: "Pick the one you need most and we'll prioritise it at launch.",
      options: ['Mechanic visits', 'Emergency towing', 'Vehicle diagnostics', 'Spare parts', 'EV & battery care'],
    },
  },
  [ROLE.mechanic]: {
    icon: Wrench,
    name: 'Mechanic',
    pitch: 'Built for skilled mechanics ready to reach more customers near them.',
    interest: {
      label: "What's your main specialty?",
      hint: "We'll match you with the jobs you do best.",
      options: ['General repair', 'Auto electrical', 'EV & battery', 'Body & paint', 'Towing & recovery'],
    },
  },
  [ROLE.learner]: {
    icon: GraduationCap,
    name: 'Learner',
    pitch: 'For anyone ready to build a real career in auto-engineering.',
    interest: {
      label: 'How much experience do you have?',
      hint: "We'll start you on the right Autowave Learn track.",
      options: ['Complete beginner', 'Some hands-on experience', 'Student or graduate', 'Working professional'],
    },
  },
}

export const roleOptions = Object.entries(roles).map(([value, { name, icon }]) => ({ value, label: name, icon }))

export const waitlistSteps = ['About you', 'Your focus', 'Your info']

export const waitlistCopy = {
  pitch: 'Trusted mechanics, towing and auto-learning, one tap away.',
  role: {
    title: 'Who are you joining as?',
    subtitle: "We'll tailor your early access to how you'll use Autowave.",
  },
  details: {
    title: 'Where should we send your invite?',
    subtitle: "We'll only use this to confirm your spot and share launch news.",
  },
}

export const nextSteps = [
  'We review every sign-up and confirm your spot by email.',
  'Early members get first access when we launch in your city.',
  'Mechanics are invited to verification before going live.',
]

export const legalLinks = {
  terms: { label: 'Terms of Service', href: '#terms' },
  privacy: { label: 'Privacy Policy', href: '#privacy' },
}
