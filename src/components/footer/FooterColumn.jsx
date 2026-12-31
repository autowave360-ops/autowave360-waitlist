import { LinkOrButton } from '@/components/ui'
import { useWaitlistLink } from '@/features/waitlist'

export default function FooterColumn({ title, links }) {
  const toLinkProps = useWaitlistLink()

  return (
    <div className="footer-column">
      <h2 className="footer-column__title">{title}</h2>
      <ul className="footer-column__links">
        {links.map(({ label, ...link }) => (
          <li key={label}>
            <LinkOrButton {...toLinkProps(link)}>{label}</LinkOrButton>
          </li>
        ))}
      </ul>
    </div>
  )
}
