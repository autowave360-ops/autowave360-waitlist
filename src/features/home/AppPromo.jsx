import { Play } from 'lucide-react'
import { AppleIcon } from '@/components/icons/BrandIcons'
import { PhoneFrame } from '@/components/ui'
import { useReveal } from '@/hooks'
import { MatchScreen } from './screens'

export default function AppPromo({ title, text, steps, storeLabel }) {
  const ref = useReveal()

  return (
    <section className="page max-w-wide pb-3">
      <div
        ref={ref}
        className="relative grid min-h-[620px] grid-cols-[1.2fr_1fr] gap-12 overflow-hidden rounded-xl bg-app-promo px-22 text-white to-960:grid-cols-[1fr] to-960:gap-0 to-960:px-8 to-600:px-5 reveal"
      >
        <div className="self-end py-18 to-960:pt-14 to-960:pb-0">
          <h2 className="mb-6 text-[clamp(34px,4.2vw,48px)] leading-[1.2] font-medium">{title}</h2>
          <p className="mb-7 max-w-[500px] text-[18px] leading-[1.6] text-white/90">{text}</p>

          <ol className="mb-9 grid gap-3 [counter-reset:step]">
            {steps.map((step) => (
              <li
                key={step}
                className="flex items-center gap-3.5 text-[15px] [counter-increment:step] before:grid before:size-7 before:shrink-0 before:place-items-center before:rounded-full before:border before:border-gold/60 before:text-gold before:text-[13px] before:font-semibold before:content-[counter(step)]"
              >
                {step}
              </li>
            ))}
          </ol>

          <p className="inline-flex flex-wrap items-center gap-6 rounded-base bg-white px-16 py-4.5 text-[18px] text-black to-600:gap-4 to-600:px-5 to-600:py-4">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-bold tracking-[0.12em] uppercase">
              {storeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Play size={16} fill="currentColor" aria-hidden="true" /> Android
            </span>
            <span className="inline-flex items-center gap-1.5">
              <AppleIcon size={16} /> iOS
            </span>
          </p>
        </div>

        <div className="flex items-end justify-center pt-18 to-960:pt-12">
          <PhoneFrame
            className="-mb-[180px] w-[380px]! to-960:-mb-[200px] to-960:w-[280px]!"
            label="Autowave app on a phone"
          >
            <MatchScreen />
          </PhoneFrame>
        </div>
      </div>
    </section>
  )
}
