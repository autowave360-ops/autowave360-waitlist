import { LinkOrButton } from '@/components/ui'
import { useWaitlistLink } from '@/features/waitlist'

export default function FooterColumn({ title, links }) {
  const toLinkProps = useWaitlistLink()

  return (
    <div>
      <h2 className="mb-5 font-body text-[17px] font-semibold">{title}</h2>
      <ul className="flex flex-col gap-4 [&_a]:text-[14px] [&_a]:text-white/85 [&_a]:transition-colors [&_a:hover]:text-white [&_a:hover]:underline">
        {links.map(({ label, ...link }) => (
          <li key={label}>
            <LinkOrButton {...toLinkProps(link)}>{label}</LinkOrButton>
          </li>
        ))}
      </ul>
    </div>
  )
}
