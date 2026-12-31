import { Accordion, Section } from '@/components/ui'
import './FaqSection.css'

export default function FaqSection({ id, title, items }) {
  return (
    <Section id={id}>
      <div className="faq">
        <h2 className="faq__title">{title}</h2>
        <Accordion items={items} defaultOpen={0} />
      </div>
    </Section>
  )
}
