import { BadgeCheck, Car, MessageCircle, Phone, Star, Wrench } from 'lucide-react'
import { cn } from '@/utils/cn'

const BUTTON = 'inline-flex h-[38px] items-center justify-center gap-1.5 rounded-[10px] px-3.5 font-semibold'

/** Illustration: a car owner waiting for a matched mechanic. */
export default function MatchScreen() {
  return (
    <div className="relative h-full text-[12.5px] leading-[1.4] text-ink [&_svg]:inline [&_svg]:align-[-2px] bg-[#ececec]">
      <svg
        className="absolute inset-x-0 top-0 h-[58%] w-full"
        viewBox="0 0 280 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="280" height="300" fill="#ececec" />
        <path d="M-10 90 L290 60 M-10 210 L290 240 M70 -10 L110 310 M200 -10 L180 310" stroke="#fff" strokeWidth="14" />
        <path d="M-10 150 L290 140" stroke="#fff" strokeWidth="8" />
        <path
          d="M96 222 L84 120 L190 110 L184 70"
          fill="none"
          stroke="#000"
          strokeWidth="4"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle cx="184" cy="70" r="9" fill="#000" />
        <circle cx="184" cy="70" r="3.5" fill="#fff" />
      </svg>

      <span
        className="absolute top-[calc(58%*222/300-16px)] left-[calc(96/280*100%-16px)] grid size-8 animate-[bob_2.4s_ease-in-out_infinite_alternate] place-items-center rounded-full border-3 border-white bg-black text-white shadow-card"
        aria-hidden="true"
      >
        <Car size={16} />
      </span>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 rounded-t-[22px] bg-white p-4.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <p className="text-muted">Mechanic arriving in</p>
        <p className="font-display text-[26px] font-bold tracking-[-0.02em]">8 min</p>

        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-black font-bold text-white">TA</span>
          <div>
            <p className="inline-flex items-center gap-1 font-semibold">
              Tunde A. <BadgeCheck size={14} className="text-gold" />
            </p>
            <p className="text-muted">
              <Star size={11} fill="currentColor" className="text-gold" /> 4.9 · 312 jobs
            </p>
          </div>
        </div>

        <p className="flex items-center gap-2 rounded-[10px] bg-surface px-3 py-2.5">
          <Wrench size={14} /> Battery & alternator check
        </p>

        <div className="grid grid-cols-[1fr_1fr] gap-2">
          <span className={cn(BUTTON, 'bg-surface text-ink')}>
            <MessageCircle size={14} /> Message
          </span>
          <span className={cn(BUTTON, 'bg-black text-white')}>
            <Phone size={14} /> Call
          </span>
        </div>
      </div>
    </div>
  )
}
