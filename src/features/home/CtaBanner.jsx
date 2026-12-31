import { WaitlistButton } from '@/features/waitlist'
import { useReveal } from '@/hooks'
import { VehicleHealthCard } from './screens'
import './CtaBanner.css'

export default function CtaBanner({ title, text, cta, preview }) {
  const ref = useReveal()

  return (
    <section className="cta-banner">
      <div ref={ref} className="cta-banner__inner reveal">
        <div className="cta-banner__body">
          <h2 className="cta-banner__title">{title}</h2>
          <p className="cta-banner__text">{text}</p>
          <WaitlistButton variant="inverse" size="lg" prefill={cta.prefill}>
            {cta.label}
          </WaitlistButton>
        </div>

        <div className="cta-banner__preview">
          <VehicleHealthCard {...preview} />
        </div>
      </div>
    </section>
  )
}
