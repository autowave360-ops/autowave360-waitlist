import { Link } from 'react-router-dom'
import { Accordion, Section } from '@/components/ui'

export default function FaqSection({ id, title, items, contact }) {
  return (
    <Section id={id}>
      <div className="rounded-xl bg-surface px-12 pt-12 pb-6 to-600:px-5 to-600:pt-8 to-600:pb-2">
        <h2 className="mb-10 max-w-[420px] text-[clamp(34px,4.2vw,48px)] leading-[1.2] font-medium text-ink-soft to-600:mb-4">
          {title}
        </h2>
        <Accordion items={items} defaultOpen={0} />
        <p className="border-t border-line py-7 text-[16px]">
          {contact.text}{' '}
          <Link to={contact.to} className="font-semibold underline decoration-gold decoration-2 underline-offset-4">
            {contact.label}
          </Link>
        </p>
      </div>
    </Section>
  )
}
