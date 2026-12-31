import { Star } from 'lucide-react'
import { WaitlistButton } from '@/features/waitlist'

/** Illustrative booking card: service shortcuts, a call to action and nearby mechanics. */
export default function BookingCard({ services, title, text, cta, listTitle, list }) {
  return (
    <div className="rounded-lg border border-[#d9d9d9] bg-white px-4 pt-5 pb-2">
      <ul className="no-scrollbar mb-4 flex gap-4 overflow-x-auto" aria-label="Services">
        {services.map(({ label, icon: Icon }) => (
          <li key={label} className="flex flex-col items-center gap-1.5 text-[12px] font-semibold">
            <span className="grid size-15 place-items-center rounded-full bg-black text-white">
              <Icon size={24} aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-center px-4 pt-2 pb-6 text-center">
        <h3 className="mb-2 text-[26px] font-medium">{title}</h3>
        <p className="mb-6 max-w-80 text-[15px] text-ink-soft">{text}</p>
        <WaitlistButton prefill={cta.prefill}>{cta.label}</WaitlistButton>
      </div>

      <p className="flex items-center gap-2 text-[13px] text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        <span>{listTitle}</span>
      </p>

      <ul aria-hidden="true">
        {list.map(({ initials, name, detail, saved }) => (
          <li key={name} className="flex items-center gap-3 py-3">
            <span className="grid size-10 place-items-center rounded-full border border-line text-[13px] font-bold">
              {initials}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block text-[14px] font-semibold">{name}</strong>
              <small className="block text-[13px] text-muted">{detail}</small>
            </span>
            <Star size={22} className={saved ? 'fill-current text-black' : 'text-ink-soft'} />
          </li>
        ))}
      </ul>
    </div>
  )
}
