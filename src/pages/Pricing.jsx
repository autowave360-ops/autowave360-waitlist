import { Check } from 'lucide-react'
import { Button, PageHero, Section } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'
import { useDocumentTitle } from '@/hooks'
import { pricingPage } from '@/data/pricing'

export default function Pricing() {
  useDocumentTitle('Pricing')
  const { hero, plans, price, launch } = pricingPage
  const { cta: launchCta, ...launchContent } = launch

  return (
    <>
      <PageHero {...hero} />
      <Section>
        <ul className="grid grid-cols-3 gap-5 to-860:grid-cols-1">
          {plans.map((plan) => (
            <li key={plan.name}>
              <PlanCard {...plan} price={price} />
            </li>
          ))}
        </ul>
      </Section>
      <Section
        {...launchContent}
        action={<Button to={launchCta.to}>{launchCta.label}</Button>}
        tone="muted"
        rounded
      />
    </>
  )
}

function PlanCard({ name, text, points, cta, price }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line p-7 transition-colors hover:border-gold">
      <h2 className="text-[22px] font-semibold">{name}</h2>
      <p className="mt-2 text-[15px] text-muted">{text}</p>

      <p className="mt-7 flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-[44px] leading-none font-medium">{price.value}</span>
        <span className="text-[14px] text-muted">{price.note}</span>
      </p>

      <ul className="my-7 grid gap-3 border-t border-line pt-6">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-[15px]">
            <Check size={18} strokeWidth={2.2} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <WaitlistButton block className="mt-auto" prefill={cta.prefill}>
        {cta.label}
      </WaitlistButton>
    </article>
  )
}
