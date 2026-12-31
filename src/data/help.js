import { Car, GraduationCap, Rocket, ShieldCheck, Wrench } from 'lucide-react'
import { contactPath } from '@/router/paths'

export const helpPage = {
  hero: { title: 'How can we help?', text: 'Search for an answer, or browse by topic below.' },
  search: { label: 'Search the help center', placeholder: 'Search for help', popular: ['Waitlist', 'Towing', 'Verification', 'Payments'] },
  contact: {
    title: "Can't find your answer?",
    subtitle: 'Get in touch and our support team will help.',
    cta: { label: 'Contact support', to: contactPath('support') },
  },
}

/** `keywords` are extra words people may search for that the question and answer do not contain. */
export const helpTopics = [
  {
    id: 'getting-started',
    icon: Rocket,
    title: 'Getting started',
    text: 'The launch, the waitlist and the app',
    items: [
      {
        title: 'When does Autowave launch?',
        content: 'We are launching first in Nigeria, then expanding to Ghana, Kenya and South Africa. Waitlist members get access first.',
        keywords: 'date when available country countries start',
      },
      {
        title: 'How do I join the waitlist?',
        content: 'Select "Join waitlist" at the top of any page, choose whether you are a car owner, mechanic or learner, then tell us where to send your invite.',
        keywords: 'sign up signup register account early access',
      },
      {
        title: 'Does it cost anything to join the waitlist?',
        content: 'No. Joining the waitlist is completely free and there is no obligation to use the app.',
        keywords: 'price pricing fee free money',
      },
      {
        title: 'What happens after I join?',
        content: 'We review every sign-up and confirm your spot by email. Early members get first access when we launch in their city.',
        keywords: 'waitlist next confirmation invite',
      },
      {
        title: 'Will there be a mobile app?',
        content: 'Yes. The Autowave app is coming soon to Android and iOS.',
        keywords: 'download phone iphone play store',
      },
      {
        title: 'Who can use Autowave?',
        content: 'Anyone aged 18 or over. Younger users can take part with consent from a parent or guardian.',
        keywords: 'age child minor',
      },
    ],
  },
  {
    id: 'car-owners',
    icon: Car,
    title: 'Car owners',
    text: 'Booking repairs, towing and parts',
    items: [
      {
        title: 'How will I book a mechanic?',
        content: 'Tell us what is wrong or run a quick AI diagnostic, then get matched with a verified mechanic nearby. You can book a visit at a time that works for you.',
        keywords: 'repair appointment schedule fix',
      },
      {
        title: 'Can I get help if I break down?',
        content: 'Yes. Autowave will offer 24/7 towing, roadside recovery and fuel delivery. Until we launch, please contact a local recovery service. If anyone is in danger, call the emergency services.',
        keywords: 'tow truck breakdown stuck emergency petrol',
      },
      {
        title: 'What does AI diagnostics do?',
        content: 'It helps you see what may need attention on your vehicle and how urgent it is, so you have some guidance before you book. A mechanic should still confirm the problem.',
        keywords: 'check engine warning light fault scan',
      },
      {
        title: 'Can I buy spare parts?',
        content: 'Yes. The marketplace will offer genuine parts from verified suppliers, with prices shown upfront.',
        keywords: 'shop buy supplier component',
      },
      {
        title: 'Will I have a record of my repairs?',
        content: "Yes. Every job, part and receipt is saved to your vehicle's digital repair history.",
        keywords: 'history log invoice',
      },
    ],
  },
  {
    id: 'mechanics',
    icon: Wrench,
    title: 'Mechanics',
    text: 'Joining, verification and jobs',
    items: [
      {
        title: 'I am a mechanic. How do I join?',
        content: 'Join the waitlist as a mechanic. We will invite you to verification and onboarding before launch in your area.',
        keywords: 'sign up register work apply',
      },
      {
        title: 'How are mechanics verified?',
        content: 'Every mechanic is background-checked and certified before they can take jobs, and DBS-verified where applicable. They must also follow our code of conduct.',
        keywords: 'verification trust safe identity certificate',
      },
      {
        title: 'Can I choose which jobs I take?',
        content: 'Yes. You are matched with customers nearby and choose the jobs you want.',
        keywords: 'accept decline requests',
      },
      {
        title: 'How will mechanics be paid?',
        content: 'You get paid securely in the app.',
        keywords: 'payment payout earnings money wallet',
      },
    ],
  },
  {
    id: 'learn',
    icon: GraduationCap,
    title: 'Autowave Learn',
    text: 'Courses and certification',
    items: [
      {
        title: 'What is Autowave Learn?',
        content: 'A learning platform for auto-engineering skills, STEM education and technical certifications, designed for young people and working technicians alike.',
        keywords: 'course training school study',
      },
      {
        title: 'Do I need experience to start?',
        content: 'No. There are beginner courses such as engine fundamentals, as well as intermediate and advanced ones for working technicians.',
        keywords: 'beginner learner level course',
      },
    ],
  },
  {
    id: 'safety',
    icon: ShieldCheck,
    title: 'Payments & safety',
    text: 'Your money and your data',
    items: [
      {
        title: 'Are payments secure?',
        content: 'Payments are processed through trusted, regulated payment providers.',
        keywords: 'pay card bank transfer money safe',
      },
      {
        title: 'How is my data used?',
        content: 'We use your details to create your account, connect you with verified providers and process payments securely. We never sell your personal data.',
        keywords: 'privacy personal information security',
      },
      {
        title: 'How much will services cost?',
        content: 'Service prices will be shared when Autowave launches. Joining the waitlist is free.',
        keywords: 'price pricing fee charge',
      },
    ],
  },
]
