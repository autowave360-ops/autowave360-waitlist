import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LogoMark } from '@/components/ui/Logo'

/** Dark service tile with a large watermark icon. The whole tile links to the service. */
export default function ServiceCard({ icon: Icon, title, text, to }) {
  return (
    <Link
      to={to}
      className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-xl bg-service p-4 text-white transition-transform duration-350 ease-soft hover:-translate-y-1 focus-visible:-outline-offset-4 focus-visible:outline-gold"
    >
      <span className="flex items-center gap-3">
        <span
          className="grid size-[38px] shrink-0 place-items-center rounded-full bg-white text-black"
          aria-hidden="true"
        >
          <LogoMark size={18} />
        </span>
        <span>
          <h3 className="font-body text-[17px] font-bold">{title}</h3>
          <span className="block text-[12px] opacity-80">Autowave</span>
        </span>
      </span>

      <Icon
        className="m-auto text-gold opacity-90 transition-transform duration-500 ease-soft group-hover:scale-106 group-hover:-rotate-4"
        size={120}
        strokeWidth={1}
        aria-hidden="true"
      />
      <span className="flex items-end justify-between gap-4">
        <span className="text-[14px] leading-normal text-white/82">{text}</span>
        <span
          className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/50 text-gold transition-colors group-hover:bg-gold group-hover:text-black"
          aria-hidden="true"
        >
          <ArrowRight size={16} />
        </span>
      </span>
    </Link>
  )
}
