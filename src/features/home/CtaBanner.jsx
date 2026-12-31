import { WaitlistButton } from '@/features/waitlist'
import { useReveal } from '@/hooks'
import { VehicleHealthCard } from './screens'

export default function CtaBanner({ title, text, cta, preview }) {
  const ref = useReveal()

  return (
    <section className="relative my-3 overflow-hidden rounded-xl bg-light-leaks py-20 text-white">
      <div ref={ref} className="grid grid-cols-[1fr_1fr] items-center gap-12 pl-page to-900:grid-cols-1 reveal">
        <div className="to-900:pr-(--gutter)">
          <h2 className="mb-6 text-[clamp(40px,5vw,64px)] leading-[1.1] font-bold tracking-[-0.02em]">{title}</h2>
          <p className="mb-8 max-w-[460px] text-[18px] leading-[1.6] text-white/92">{text}</p>
          <WaitlistButton variant="inverse" size="lg" prefill={cta.prefill}>
            {cta.label}
          </WaitlistButton>
        </div>

        <div className="-mr-2 to-900:pl-(--gutter)">
          <VehicleHealthCard {...preview} />
        </div>
      </div>
    </section>
  )
}
