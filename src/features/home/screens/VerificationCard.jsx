import { BadgeCheck, CircleCheck, Star } from 'lucide-react'
import './VerificationCard.css'

/** Illustration: a verified mechanic profile. @param {string[]} checks */
export default function VerificationCard({ checks }) {
  return (
    <div className="verification-card" aria-hidden="true">
      <div className="verification-card__profile">
        <span className="verification-card__avatar">TA</span>
        <div>
          <p className="verification-card__name">
            Tunde A. <BadgeCheck size={18} />
          </p>
          <p className="verification-card__meta">
            <Star size={13} fill="currentColor" /> 4.9 · Engine & electrical · Lagos
          </p>
        </div>
      </div>

      <p className="verification-card__label">Verification</p>
      <ul className="verification-card__checks">
        {checks.map((check) => (
          <li key={check}>
            <span>{check}</span>
            <CircleCheck size={20} />
          </li>
        ))}
      </ul>

      <div className="verification-card__footer">
        <span>Status</span>
        <strong>Verified mechanic</strong>
      </div>
    </div>
  )
}
