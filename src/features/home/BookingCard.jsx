import { Star } from 'lucide-react'
import { WaitlistButton } from '@/features/waitlist'
import { cn } from '@/utils/cn'
import './BookingCard.css'

/** Illustrative booking card: service shortcuts, a call to action and nearby mechanics. */
export default function BookingCard({ services, title, text, cta, listTitle, list }) {
  return (
    <div className="booking-card">
      <ul className="booking-card__services" aria-label="Services">
        {services.map(({ label, icon: Icon }) => (
          <li key={label}>
            <span className="booking-card__service-icon">
              <Icon size={24} aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>

      <div className="booking-card__body">
        <h3 className="booking-card__title">{title}</h3>
        <p className="booking-card__text">{text}</p>
        <WaitlistButton prefill={cta.prefill}>{cta.label}</WaitlistButton>
      </div>

      <p className="booking-card__divider">
        <span>{listTitle}</span>
      </p>

      <ul className="booking-card__list" aria-hidden="true">
        {list.map(({ initials, name, detail, saved }) => (
          <li key={name}>
            <span className="booking-card__avatar">{initials}</span>
            <span className="booking-card__person">
              <strong>{name}</strong>
              <small>{detail}</small>
            </span>
            <Star size={22} className={cn('booking-card__star', saved && 'is-saved')} />
          </li>
        ))}
      </ul>
    </div>
  )
}
