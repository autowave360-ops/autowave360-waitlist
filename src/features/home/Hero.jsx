import { Eyebrow, PhoneFrame } from '@/components/ui'
import { WaitlistButton, useWaitlist } from '@/features/waitlist'
import { DashboardMock, MatchScreen } from './screens'

export default function Hero({ eyebrow, title, text, actions }) {
  const { openWaitlist } = useWaitlist()

  return (
    <section
      className="relative overflow-hidden bg-hero pt-[calc(var(--header-h)+64px)] text-white to-760:pt-[calc(var(--header-h)+40px)]"
      id="top"
    >
      <span
        className="absolute bottom-10 left-0 h-[200px] w-[220px] bg-dots opacity-90 to-760:hidden"
        aria-hidden="true"
      />

      <div className="page flex max-w-[760px] animate-[rise_0.8s_var(--ease-soft)_both] flex-col items-center text-center">
        <Eyebrow onClick={() => openWaitlist()} withArrow>
          {eyebrow}
        </Eyebrow>
        <h1 className="my-8 text-[clamp(36px,5.6vw,64px)] leading-[1.12] font-bold tracking-[-0.02em]">{title}</h1>
        <p className="mb-7 max-w-[600px] text-[18px] leading-[1.6] text-white/92 to-760:text-[16px]">{text}</p>

        <div className="flex flex-wrap justify-center gap-4 to-760:w-full to-760:max-w-80 to-760:flex-col">
          {actions.map(({ label, icon: Icon, prefill }) => (
            <WaitlistButton key={label} variant="inverse" size="lg" prefill={prefill}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </WaitlistButton>
          ))}
        </div>
      </div>

      <div className="page relative mt-28 h-[360px] animate-[rise_1s_var(--ease-soft)_0.15s_both] overflow-hidden to-760:mt-24 to-760:h-[440px] to-760:[zoom:0.55]">
        <DashboardMock />
        <PhoneFrame
          className="absolute top-0 right-[calc(var(--gutter)+8px)] w-[250px]!"
          label="Autowave app showing a mechanic on the way"
        >
          <MatchScreen />
        </PhoneFrame>
      </div>
    </section>
  )
}
