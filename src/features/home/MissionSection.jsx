import { Button, Stat } from '@/components/ui'
import { useReveal } from '@/hooks'

export default function MissionSection({ id, title, text, cta, tagline, stats }) {
  const ref = useReveal()

  return (
    <section
      id={id}
      className="relative mt-3 overflow-hidden rounded-2xl bg-grain py-20 before:absolute before:top-[10%] before:left-[18%] before:h-[480px] before:w-[380px] before:rounded-[50%] before:bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,255,255,0)_70%)] before:blur-[40px]"
    >
      <div
        ref={ref}
        className="relative grid grid-cols-[0.75fr_1fr] items-center gap-16 pl-page to-960:grid-cols-[1fr] to-960:gap-10 reveal"
      >
        <div className="to-960:pr-(--gutter)">
          <h2 className="mb-6 text-[clamp(40px,5vw,64px)] leading-[1.1] font-bold tracking-[-0.03em]">{title}</h2>
          <p className="mb-8 text-[18px] leading-[1.6] text-ink-soft">{text}</p>
          <Button href={cta.href}>{cta.label}</Button>
        </div>

        <div className="flex min-h-[560px] flex-col justify-between gap-14 rounded-l-xl bg-panel p-14 text-white to-960:min-h-0 to-960:px-8 to-960:py-10">
          <blockquote className="font-display text-[clamp(26px,3vw,38px)] leading-[1.25] font-medium">
            {tagline}
          </blockquote>
          <div className="grid max-w-[620px] grid-cols-[repeat(3,1fr)] gap-8 to-960:grid-cols-[1fr]">
            {stats.map((stat) => (
              <Stat key={stat.label} compact {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
