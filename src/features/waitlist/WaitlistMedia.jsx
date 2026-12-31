import { LogoMark } from '@/components/ui'
import mechanicPhoto from '@/assets/waitlist-mechanic.jpg'

/** Photo panel beside the flow. The pitch changes with the role the visitor picks. */
export default function WaitlistMedia({ pitch }) {
  return (
    <div className="relative overflow-hidden bg-black after:absolute after:inset-0 after:bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.35)_38%,transparent_62%)] to-860:hidden">
      <img
        className="absolute inset-0 size-full object-cover object-[40%_20%]"
        src={mechanicPhoto}
        alt=""
        width="736"
        height="1015"
      />

      <div className="absolute inset-x-9 bottom-10 z-1 text-white">
        <span className="mb-4 inline-flex items-center gap-2.5 font-display text-[22px] font-bold tracking-[-0.01em]">
          <LogoMark size={24} />
          Autowave
        </span>
        <p
          key={pitch}
          className="max-w-[340px] animate-[fade_0.5s_var(--ease-soft)_both] text-[19px] leading-[1.45] text-white/92"
        >
          {pitch}
        </p>
      </div>
    </div>
  )
}
