import { Button } from '@/components/ui'
import { useWaitlist } from './waitlistContext'

/**
 * Opens the waitlist modal. Anything in `prefill` (role, interest, email, city) is carried in,
 * so the visitor skips what they have already told us. `onClick` runs first, e.g. to close a menu.
 */
export default function WaitlistButton({ prefill, onClick, children = 'Join the waitlist', ...buttonProps }) {
  const { openWaitlist } = useWaitlist()

  const handleClick = () => {
    onClick?.()
    openWaitlist(prefill)
  }

  return (
    <Button onClick={handleClick} {...buttonProps}>
      {children}
    </Button>
  )
}
