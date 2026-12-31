import { LogoMark } from '@/components/ui'
import { copyright, footerColumns, launchMarkets, legalNote, socialLinks, supportContact } from '@/data/footer'
import FooterColumn from './FooterColumn'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-xl bg-night pt-20 text-white to-600:pt-14">
      <div className="page">
        <div className="mb-18 grid grid-cols-[1fr_3fr] gap-12 to-860:grid-cols-[1fr]">
          <LogoMark size={88} className="text-white" />
          <div className="grid grid-cols-[repeat(4,1fr)] gap-8 to-860:grid-cols-[repeat(2,1fr)]">
            {footerColumns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(4,1fr)] gap-x-8 gap-y-12 pb-18 to-860:grid-cols-[repeat(2,1fr)]">
          {[...launchMarkets, supportContact].map(({ title, lines }) => (
            <div key={title}>
              <h3 className="mb-4 font-body text-[17px] font-semibold">{title}</h3>
              {lines.map((line) => (
                <p key={line} className="text-[14px] leading-[1.7] text-white/85">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/14 py-8 to-600:flex-col to-600:items-start">
          <p className="text-[14px] font-bold">{copyright}</p>
          <ul className="flex gap-2">
            {socialLinks.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full bg-white/14 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-b border-white/14 pt-6 pb-10 text-[14px] font-bold">{legalNote}</p>
      </div>

      <p
        className="mt-6 -mb-[0.22em] text-center font-display text-[clamp(96px,21vw,300px)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap text-white/6 select-none"
        aria-hidden="true"
      >
        Autowave
      </p>
    </footer>
  )
}
