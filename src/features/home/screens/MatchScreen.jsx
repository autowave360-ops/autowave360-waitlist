import { BadgeCheck, Car, MessageCircle, Phone, Star, Wrench } from 'lucide-react'
import './screens.css'

/** Illustration: a car owner waiting for a matched mechanic. */
export default function MatchScreen() {
  return (
    <div className="screen screen--map">
      <svg className="screen__map" viewBox="0 0 280 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="280" height="300" fill="#ececec" />
        <path d="M-10 90 L290 60 M-10 210 L290 240 M70 -10 L110 310 M200 -10 L180 310" stroke="#fff" strokeWidth="14" />
        <path d="M-10 150 L290 140" stroke="#fff" strokeWidth="8" />
        <path d="M96 222 L84 120 L190 110 L184 70" fill="none" stroke="#000" strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
        <circle cx="184" cy="70" r="9" fill="#000" />
        <circle cx="184" cy="70" r="3.5" fill="#fff" />
      </svg>

      <span className="screen__car" aria-hidden="true">
        <Car size={16} />
      </span>

      <div className="screen__sheet">
        <p className="screen__muted">Mechanic arriving in</p>
        <p className="screen__headline">8 min</p>

        <div className="screen__person">
          <span className="screen__avatar">TA</span>
          <div>
            <p className="screen__strong">
              Tunde A. <BadgeCheck size={14} />
            </p>
            <p className="screen__muted">
              <Star size={11} fill="currentColor" /> 4.9 · 312 jobs
            </p>
          </div>
        </div>

        <p className="screen__row">
          <Wrench size={14} /> Battery & alternator check
        </p>

        <div className="screen__actions">
          <span className="screen__button screen__button--light">
            <MessageCircle size={14} /> Message
          </span>
          <span className="screen__button">
            <Phone size={14} /> Call
          </span>
        </div>
      </div>
    </div>
  )
}
