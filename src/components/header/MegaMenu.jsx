import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import mechanicPhoto from '@/assets/waitlist-mechanic.jpg'
import { useWaitlist } from '@/features/waitlist'
import MenuLink from './MenuLink'

const HEADING = 'text-[12px] font-semibold tracking-[0.12em] text-muted uppercase'
const CARD = 'rounded-lg border border-line p-6'

/** Contents of the wide dropdown: columns of links, then a waitlist card and a short list of questions. */
export default function MegaMenu({ columns, promo, links, onNavigate }) {
  const { openWaitlist } = useWaitlist()

  return (
    <div className="page grid grid-cols-[1fr_1fr_1.15fr] gap-8 py-10">
      {columns.map(({ title, items }) => (
        <div key={title}>
          <p className={`${HEADING} mb-3`}>{title}</p>
          <ul className="grid gap-1.5">
            {items.map((item) => (
              <li key={item.label}>
                <MenuLink {...item} onClick={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="grid content-start gap-4">
        <button
          type="button"
          className={`${CARD} group text-left transition-colors hover:border-gold`}
          onClick={() => {
            onNavigate()
            openWaitlist()
          }}
        >
          <span className={`${HEADING} mb-4 flex items-center gap-1.5`}>
            {promo.title}
            <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="flex items-center gap-4">
            <img
              src={mechanicPhoto}
              alt=""
              width="736"
              height="1015"
              className="h-16 w-24 shrink-0 rounded-md object-cover object-[40%_20%]"
            />
            <span className="text-[16px] leading-snug font-semibold">{promo.text}</span>
          </span>
        </button>

        <div className={CARD}>
          <p className={`${HEADING} mb-3`}>{links.title}</p>
          <ul>
            {links.items.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  onClick={onNavigate}
                  className="group flex items-center justify-between gap-4 py-2 text-[16px] font-medium transition-colors hover:text-gold-deep"
                >
                  {label}
                  <ArrowRight size={16} className="text-gold-deep" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
