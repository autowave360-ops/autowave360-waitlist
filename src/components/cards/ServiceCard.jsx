import { LogoMark } from '@/components/ui/Logo'

/** Dark service tile with a large watermark icon. */
export default function ServiceCard({ icon: Icon, title, text }) {
  return (
    <article className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-xl bg-service p-4 text-white transition-transform duration-350 ease-soft hover:-translate-y-1">
      <header className="flex items-center gap-3">
        <span
          className="grid size-[38px] shrink-0 place-items-center rounded-full bg-white text-black"
          aria-hidden="true"
        >
          <LogoMark size={18} />
        </span>
        <div>
          <h3 className="font-body text-[17px] font-bold">{title}</h3>
          <p className="text-[12px] opacity-80">Autowave</p>
        </div>
      </header>

      <Icon
        className="m-auto opacity-90 transition-transform duration-500 ease-soft group-hover:scale-106 group-hover:-rotate-4"
        size={120}
        strokeWidth={1}
        aria-hidden="true"
      />
      <p className="text-[14px] leading-normal text-white/82">{text}</p>
    </article>
  )
}
