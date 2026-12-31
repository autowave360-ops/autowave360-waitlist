import { BadgeCheck, CircleCheck, Star } from 'lucide-react'

/** Illustration: a verified mechanic profile. @param {string[]} checks */
export default function VerificationCard({ checks }) {
  return (
    <div className="mx-auto max-w-[460px] rounded-xl border border-line bg-white p-7 shadow-card" aria-hidden="true">
      <div className="flex items-center gap-4 border-b border-line pb-6">
        <span className="grid size-14 place-items-center rounded-full bg-black font-display text-[18px] font-semibold text-white">
          TA
        </span>
        <div>
          <p className="flex items-center gap-1.5 font-display text-[20px] font-semibold">
            Tunde A. <BadgeCheck size={18} className="text-gold" />
          </p>
          <p className="flex items-center gap-1.5 text-[14px] text-muted">
            <Star size={13} fill="currentColor" className="text-gold" /> 4.9 · Engine & electrical · Lagos
          </p>
        </div>
      </div>

      <p className="mt-5 mb-1 text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">Verification</p>
      <ul>
        {checks.map((check) => (
          <li
            key={check}
            className="flex items-center justify-between border-b border-line py-3.5 text-[15px] font-medium"
          >
            <span>{check}</span>
            <CircleCheck size={20} />
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between rounded-md bg-black px-4 py-3.5 text-[14px] text-white">
        <span>Status</span>
        <strong>Verified mechanic</strong>
      </div>
    </div>
  )
}
