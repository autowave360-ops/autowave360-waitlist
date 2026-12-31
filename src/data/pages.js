import { BadgeCheck, Car, GraduationCap, MapPin, Rocket, UserPlus, Wrench } from 'lucide-react'
import { contactEmail, launchMarkets } from '@/data/footer'
import { finalCta, learn, mechanics } from '@/data/home'
import { ROUTES } from '@/router/paths'

// Copy that belongs to a single page. Sections shared between pages live in data/home.js.

export const homeAudiences = {
  title: 'Where would you like to start?',
  items: [
    {
      icon: Car,
      title: 'I own a car',
      text: 'Book trusted mechanics, towing and diagnostics on your schedule.',
      link: { label: 'For car owners', to: ROUTES.carOwners },
    },
    {
      icon: Wrench,
      title: "I'm a mechanic",
      text: 'Get matched with customers nearby and get paid securely in the app.',
      link: { label: 'For mechanics', to: ROUTES.mechanics },
    },
    {
      icon: GraduationCap,
      title: 'I want to learn',
      text: 'Build practical auto-engineering skills, from engine basics to EV systems.',
      link: { label: 'Explore Auto Learn', to: ROUTES.learn },
    },
  ],
}

export const servicesPage = {
  hero: {
    eyebrow: 'Services',
    title: 'Everything your vehicle needs',
    text: 'One platform for every part of owning, fixing and understanding a vehicle, and the circular infrastructure behind it.',
  },
  cta: finalCta,
}

export const carOwnersPage = {
  hero: {
    eyebrow: 'Car owners',
    title: 'Trusted help, whenever your car needs it',
    text: 'Certified mechanics, emergency towing and AI diagnostics, all from one app.',
  },
  cta: finalCta,
}

export const mechanicsPage = {
  hero: {
    eyebrow: 'Mechanics',
    title: 'Reach more customers near you',
    text: 'Autowave brings the jobs to you, so you can focus on the work you do best.',
  },
  steps: {
    title: 'How joining works',
    items: [
      { icon: UserPlus, title: '1. Join the waitlist', text: 'Tell us your specialty and where you work.' },
      { icon: BadgeCheck, title: '2. Get verified', text: 'We invite you to a background check and certification.' },
      { icon: Rocket, title: '3. Start taking jobs', text: 'Choose the jobs you want once we launch in your area.' },
    ],
  },
  cta: {
    ...finalCta,
    title: 'Be ready on day one',
    text: 'Join the waitlist and we will invite you to verification and onboarding before launch in your area.',
    cta: mechanics.cta,
  },
}

export const learnPage = {
  hero: {
    eyebrow: 'Autowave Learn',
    title: 'Skills that keep Africa moving',
    text: 'Practical, AI-assisted auto-engineering courses, STEM education and technical certifications.',
  },
  audiences: {
    title: 'Start from where you are',
    items: [
      { icon: Rocket, title: 'Complete beginners', text: 'Start with engine fundamentals. No experience needed.' },
      { icon: GraduationCap, title: 'Students and graduates', text: 'Add hands-on workshop skills to what you already know.' },
      { icon: Wrench, title: 'Working technicians', text: 'Move into EV battery systems and AI diagnostics.' },
    ],
  },
  cta: {
    ...finalCta,
    title: 'Start learning first',
    text: 'Join the waitlist and get early access to Autowave Learn.',
    cta: learn.cta,
  },
}

export const aboutPage = {
  hero: {
    eyebrow: 'About us',
    title: 'Better vehicle care for Africa',
    text: 'We connect the people who own, fix, power and recycle vehicles.',
  },
  markets: {
    title: "Where we're launching",
    items: launchMarkets.map(({ title, lines }) => ({ icon: MapPin, title, text: lines.join('. ') })),
  },
  cta: finalCta,
}

export const faqPage = {
  hero: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    text: 'What to know about the launch, the waitlist, mechanics and your data.',
  },
  contact: {
    title: 'Still have a question?',
    subtitle: 'Send us an email and our support team will help.',
    cta: { label: 'Email support', href: `mailto:${contactEmail}` },
  },
}
