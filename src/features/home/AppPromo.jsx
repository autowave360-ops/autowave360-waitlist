import { Play } from 'lucide-react'
import { AppleIcon } from '@/components/icons/BrandIcons'
import { PhoneFrame } from '@/components/ui'
import { useReveal } from '@/hooks'
import { MatchScreen } from './screens'
import './AppPromo.css'

export default function AppPromo({ title, text, steps, storeLabel }) {
  const ref = useReveal()

  return (
    <section className="container container--wide app-promo-wrap">
      <div ref={ref} className="app-promo reveal">
        <div className="app-promo__body">
          <h2 className="app-promo__title">{title}</h2>
          <p className="app-promo__text">{text}</p>

          <ol className="app-promo__steps">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <p className="app-promo__stores">
            <span className="app-promo__store-label">{storeLabel}</span>
            <span>
              <Play size={16} fill="currentColor" aria-hidden="true" /> Android
            </span>
            <span>
              <AppleIcon size={16} /> iOS
            </span>
          </p>
        </div>

        <div className="app-promo__media">
          <PhoneFrame label="Autowave app on a phone">
            <MatchScreen />
          </PhoneFrame>
        </div>
      </div>
    </section>
  )
}
