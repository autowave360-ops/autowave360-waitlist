import { Eyebrow, PhoneFrame } from '@/components/ui'
import { WaitlistButton, useWaitlist } from '@/features/waitlist'
import { DashboardMock, MatchScreen } from './screens'
import './Hero.css'

export default function Hero({ eyebrow, title, text, actions }) {
  const { openWaitlist } = useWaitlist()

  return (
    <section className="hero" id="top">
      <span className="hero__dots" aria-hidden="true" />

      <div className="container hero__content">
        <Eyebrow onClick={() => openWaitlist()} withArrow>
          {eyebrow}
        </Eyebrow>
        <h1 className="hero__title">{title}</h1>
        <p className="hero__text">{text}</p>

        <div className="hero__actions">
          {actions.map(({ label, icon: Icon, prefill }) => (
            <WaitlistButton key={label} variant="inverse" size="lg" prefill={prefill}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </WaitlistButton>
          ))}
        </div>
      </div>

      <div className="container hero__preview">
        <DashboardMock />
        <PhoneFrame className="hero__phone" label="Autowave app showing a mechanic on the way">
          <MatchScreen />
        </PhoneFrame>
      </div>
    </section>
  )
}
