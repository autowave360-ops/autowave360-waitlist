import { Section, Stat } from '@/components/ui'
import './TrustStrip.css'

export default function TrustStrip({ title, stat }) {
  return (
    <Section className="trust-strip">
      <div className="trust-strip__inner">
        <h2 className="trust-strip__title">{title}</h2>
        <Stat {...stat} />
      </div>
    </Section>
  )
}
