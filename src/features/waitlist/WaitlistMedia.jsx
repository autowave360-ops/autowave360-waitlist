import { LogoMark } from '@/components/ui'
import mechanicPhoto from '@/assets/waitlist-mechanic.jpg'

/** Photo panel beside the flow. The pitch changes with the role the visitor picks. */
export default function WaitlistMedia({ pitch }) {
  return (
    <div className="waitlist-media">
      <img className="waitlist-media__photo" src={mechanicPhoto} alt="" width="736" height="1015" />

      <div className="waitlist-media__caption">
        <span className="waitlist-media__brand">
          <LogoMark size={24} />
          Autowave
        </span>
        <p key={pitch} className="waitlist-media__pitch">
          {pitch}
        </p>
      </div>
    </div>
  )
}
