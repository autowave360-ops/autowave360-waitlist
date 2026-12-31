import { LogoMark } from '@/components/ui/Logo'
import './ServiceCard.css'

/** Dark service tile with a large watermark icon. */
export default function ServiceCard({ icon: Icon, title, text }) {
  return (
    <article className="service-card">
      <header className="service-card__header">
        <span className="service-card__badge" aria-hidden="true">
          <LogoMark size={18} />
        </span>
        <div>
          <h3 className="service-card__title">{title}</h3>
          <p className="service-card__source">Autowave</p>
        </div>
      </header>

      <Icon className="service-card__watermark" size={120} strokeWidth={1} aria-hidden="true" />
      <p className="service-card__text">{text}</p>
    </article>
  )
}
