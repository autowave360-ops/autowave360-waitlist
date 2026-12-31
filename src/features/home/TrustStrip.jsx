import { Section, Stat } from '@/components/ui'

export default function TrustStrip({ title, stat }) {
  return (
    <Section spacing="py-10">
      <div className="flex items-center justify-between gap-10 to-700:flex-col to-700:items-start to-700:gap-6">
        <h2 className="max-w-[560px] text-[clamp(24px,2.6vw,32px)] leading-[1.25] font-medium text-ink-soft">
          {title}
        </h2>
        <Stat {...stat} />
      </div>
    </Section>
  )
}
