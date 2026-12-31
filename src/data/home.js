import {
  Activity, BatteryCharging, BookOpen, CalendarClock, Cpu, Fuel, GraduationCap, History, Lock, MapPin, Recycle,
  ShieldCheck, Ship, Star, Store, Truck, Users, Wallet, Wrench,
} from 'lucide-react'
import { ROLE } from '@/data/waitlist'
import { ROUTES } from '@/router/paths'

export const hero = {
  eyebrow: 'Launching first in Nigeria',
  title: 'Car trouble? A trusted mechanic is one tap away.',
  text: 'Autowave connects car owners with certified mechanics, emergency towing and AI diagnostics, on demand, across Africa.',
  actions: [
    { label: 'Join the waitlist', icon: Users, prefill: { role: ROLE.driver } },
    { label: "I'm a mechanic", icon: Wrench, prefill: { role: ROLE.mechanic } },
  ],
}

export const trust = {
  title: "Africa's on-demand platform for mechanics, towing and auto-engineering.",
  stat: { value: '$45B+', label: 'African automotive market' },
}

export const drivers = {
  id: 'drivers',
  title: 'Fix your car on your schedule',
  text: 'No more guessing, haggling or waiting at the roadside. Autowave puts trusted help in your pocket, whenever your vehicle needs it.',
  features: [
    { icon: Activity, title: 'Real-time diagnostics', text: 'See what needs attention, and how urgent it is.' },
    { icon: Cpu, title: 'AI mechanic support', text: 'Get instant guidance before you book.' },
    { icon: CalendarClock, title: 'Smart scheduling', text: 'Book a visit at a time that works for you.' },
    { icon: History, title: 'Digital repair history', text: "Every job, part and receipt saved to your vehicle's record." },
  ],
  card: {
    services: [
      { label: 'Mechanic', icon: Wrench },
      { label: 'Towing', icon: Truck },
      { label: 'Diagnostics', icon: Activity },
      { label: 'Parts', icon: Store },
      { label: 'EV care', icon: BatteryCharging },
      { label: 'Fuel', icon: Fuel },
    ],
    title: 'Book a trusted mechanic in minutes',
    text: 'Repairs, diagnostics and towing from verified professionals near you.',
    cta: { label: 'Join as a car owner', prefill: { role: ROLE.driver } },
    listTitle: 'Mechanics near you',
    // Illustrative preview of the app, not real listings.
    list: [
      { initials: 'TA', name: 'Tunde A.', detail: 'Engine & electrical · 1.2 km', saved: false },
      { initials: 'CO', name: 'Chiamaka O.', detail: 'EV & battery · 2.0 km', saved: true },
      { initials: 'BK', name: 'Bello K.', detail: 'Brakes & suspension · 2.6 km', saved: false },
      { initials: 'EM', name: 'Emeka M.', detail: 'Towing & recovery · 3.1 km', saved: false },
    ],
  },
}

export const mechanics = {
  id: 'mechanics',
  title: 'Turn your skills into steady work',
  text: 'Get matched with customers nearby, choose the jobs you want and get paid securely in the app. Every mechanic is background-checked and certified before joining.',
  cta: { label: 'Join as a mechanic', prefill: { role: ROLE.mechanic } },
  tables: [
    {
      label: 'Job requests',
      columns: [
        { key: 'job', label: 'Job requests', type: 'title' },
        { key: 'distance', label: 'Distance' },
        { key: 'payout', label: 'Payout' },
        { key: 'time', label: 'Requested' },
        { key: 'status', label: 'Status', type: 'status' },
      ],
      rows: [
        {
          job: { icon: Wrench, title: 'Brake pads', subtitle: 'Toyota Corolla' },
          distance: '2.1 km',
          payout: '₦15,000',
          time: '2 min ago',
          status: { label: 'New', tone: 'solid' },
        },
        {
          job: { icon: Activity, title: 'Diagnostics', subtitle: 'Honda Accord' },
          distance: '3.4 km',
          payout: '₦8,000',
          time: '9 min ago',
          status: { label: 'New', tone: 'solid' },
        },
        {
          job: { icon: BatteryCharging, title: 'Battery swap', subtitle: 'Lexus RX 350' },
          distance: '4.8 km',
          payout: '₦12,500',
          time: '15 min ago',
          status: { label: 'Accepted', tone: 'soft' },
        },
      ],
    },
    {
      label: 'Completed jobs',
      columns: [
        { key: 'job', label: 'Completed', type: 'title' },
        { key: 'rating', label: 'Rating' },
        { key: 'payout', label: 'Earned' },
        { key: 'date', label: 'Date' },
        { key: 'status', label: 'Status', type: 'status' },
      ],
      rows: [
        {
          job: { icon: Truck, title: 'Tow to workshop', subtitle: 'Kia Rio' },
          rating: '5.0 ★',
          payout: '₦20,000',
          date: 'Today',
          status: { label: 'Paid', tone: 'soft' },
        },
        {
          job: { icon: Wrench, title: 'Oil service', subtitle: 'Toyota Camry' },
          rating: '4.9 ★',
          payout: '₦9,500',
          date: 'Yesterday',
          status: { label: 'Paid', tone: 'soft' },
        },
        {
          job: { icon: Activity, title: 'AC repair', subtitle: 'Hyundai Elantra' },
          rating: '5.0 ★',
          payout: '₦18,000',
          date: 'Mon',
          status: { label: 'Processing', tone: 'muted' },
        },
      ],
    },
  ],
}

export const learn = {
  id: 'learn',
  title: 'Learn auto-engineering. Build a career.',
  text: "Autowave Learn is training Africa's next generation of auto-engineers, from first-timers to working technicians.",
  features: [
    { icon: Wrench, title: 'Practical auto-engineering skills', text: 'From engine basics to EV systems.' },
    { icon: Cpu, title: 'AI-assisted learning', text: 'A personal tutor that adapts to your pace.' },
    { icon: BookOpen, title: 'STEM for every young person', text: 'Built with out-of-school youth in mind.' },
  ],
  cta: { label: 'Join as a learner', prefill: { role: ROLE.learner } },
  table: {
    label: 'Autowave Learn courses',
    columns: [
      { key: 'course', label: 'Courses', type: 'title' },
      { key: 'modules', label: 'Modules' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
    rows: [
      {
        course: { icon: Wrench, title: 'Engine fundamentals', subtitle: 'Beginner' },
        modules: '6',
        status: { label: 'In progress', tone: 'solid' },
      },
      {
        course: { icon: BatteryCharging, title: 'EV battery systems', subtitle: 'Intermediate' },
        modules: '5',
        status: { label: 'Up next', tone: 'soft' },
      },
      {
        course: { icon: Cpu, title: 'Diagnostics with AI', subtitle: 'Intermediate' },
        modules: '4',
        status: { label: 'Up next', tone: 'soft' },
      },
      {
        course: { icon: GraduationCap, title: 'Workshop certification', subtitle: 'Advanced' },
        modules: '8',
        status: { label: 'Locked', tone: 'muted' },
      },
    ],
  },
}

export const safety = {
  id: 'safety',
  title: 'Built on trust, from the first tap',
  text: 'Your car, your money and your data deserve to be handled with care.',
  features: [
    {
      icon: ShieldCheck,
      title: 'Verified mechanics',
      text: 'Background-checked and certified, and DBS-verified where applicable.',
    },
    { icon: Wallet, title: 'Secure payments', text: 'Processed through trusted, regulated payment providers.' },
    { icon: Lock, title: 'Your data, protected', text: 'Encrypted with industry best practice. We never sell your data.' },
  ],
  checks: ['Identity verified', 'Background check', 'Certification', 'DBS check where applicable'],
}

export const services = {
  id: 'services',
  eyebrow: 'Services',
  title: 'Everything your vehicle needs',
  text: 'One platform for every part of owning, fixing and understanding a vehicle, and the circular infrastructure behind it.',
  items: [
    { icon: Wrench, title: 'Mechanic on demand', text: 'Certified mechanics at your location or a trusted workshop nearby.' },
    { icon: Truck, title: 'Emergency towing', text: '24/7 towing, roadside recovery and fuel delivery.' },
    { icon: Cpu, title: 'AI diagnostics', text: 'Understand what is wrong before anyone touches your car.' },
    { icon: Store, title: 'Spare parts marketplace', text: 'Genuine parts from verified suppliers, priced upfront.' },
    { icon: GraduationCap, title: 'Autowave Learn', text: 'Practical, AI-assisted auto-engineering courses.' },
    { icon: BatteryCharging, title: 'EV & battery care', text: 'Diagnostics, refurbishment and battery health analytics.' },
    { icon: Recycle, title: 'Battery recycling', text: 'Collection centres and lithium recovery partnerships.' },
    { icon: Ship, title: 'Marine recycling', text: 'Responsible ship dismantling and scrap metal recovery.' },
    { icon: Users, title: 'Fleets & business', text: 'Fleet management, compliance tracking and priority recovery.' },
  ],
  cta: { label: 'See all services', to: ROUTES.services },
}

export const appPromo = {
  title: 'Help is one tap away',
  text: 'Autowave is not just a website. Soon you will have trusted mechanics, towing and diagnostics in your pocket.',
  steps: [
    'Tell us what is wrong, or run a quick AI diagnostic.',
    'Get matched with a verified mechanic or tow truck nearby.',
    'Track the job, pay securely and keep a digital repair history.',
  ],
  storeLabel: 'Coming soon',
}

export const mission = {
  id: 'about',
  title: 'Building a sustainable mobility ecosystem for Africa',
  text: 'Autowave is an automotive engineering, repair and electric mobility start-up connecting vehicle owners, EV users, mechanics, battery specialists and recycling partners.',
  cta: { label: 'Partner with us', href: 'mailto:support@autowave.africa' },
  tagline: '“From everyday transport wahala to beta life, na Autowave dey run am.”',
  stats: [
    { value: '$45B+', label: 'African automotive industry, every year' },
    { value: '70%', label: 'of imported used vehicles lack sustainable lifecycle care' },
    { value: '$95B+', label: 'global EV battery recycling market by 2040' },
  ],
}

export const faq = {
  id: 'faq',
  title: 'Frequently Asked Questions',
  items: [
    {
      title: 'When does Autowave launch?',
      content:
        'We are launching first in Nigeria, then expanding to Ghana, Kenya and South Africa. Waitlist members get access first.',
    },
    {
      title: 'Does it cost anything to join the waitlist?',
      content: 'No. Joining the waitlist is completely free and there is no obligation to use the app.',
    },
    {
      title: 'How are mechanics verified?',
      content:
        'Every mechanic is background-checked and certified before they can take jobs, and DBS-verified where applicable. They must also follow our code of conduct.',
    },
    {
      title: 'I am a mechanic. How do I join?',
      content:
        'Join the waitlist as a mechanic. We will invite you to verification and onboarding before launch in your area.',
    },
    {
      title: 'What is Autowave Learn?',
      content:
        'A learning platform for auto-engineering skills, STEM education and technical certifications, designed for young people and working technicians alike.',
    },
    {
      title: 'Who can use Autowave?',
      content: 'Anyone aged 18 or over. Younger users can take part with consent from a parent or guardian.',
    },
    {
      title: 'How is my data used?',
      content:
        'We use your details to create your account, connect you with verified providers and process payments securely. We never sell your personal data.',
    },
  ],
}

export const finalCta = {
  title: 'Be first in line',
  text: 'Join the waitlist and get early access to mechanics, towing, diagnostics and Autowave Learn when we launch near you.',
  cta: { label: 'Join the waitlist' },
  // Illustrative preview of the app, not real data.
  preview: {
    vehicle: 'Toyota Corolla · 2016',
    score: 82,
    change: '6 points this month',
    note: 'Next service: brake pads in 2 weeks',
    ranges: ['1W', '1M', '3M', '6M', '1Y', 'ALL'],
    activeRange: '6M',
    points: [52, 55, 50, 58, 57, 61, 59, 64, 62, 60, 66, 70, 68, 72, 71, 76, 74, 79, 78, 82],
  },
}
