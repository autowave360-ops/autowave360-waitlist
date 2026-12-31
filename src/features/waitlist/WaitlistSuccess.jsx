import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui'
import { nextSteps } from '@/data/waitlist'
import { ROUTES, WAITLIST_QUERY } from '@/router/paths'
import WaitlistStep from './WaitlistStep'

const COPIED_RESET_MS = 2500

export default function WaitlistSuccess({ entry, onDone }) {
  const [copied, setCopied] = useState(false)

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${ROUTES.home}?${WAITLIST_QUERY}`)
      setCopied(true)
      setTimeout(() => setCopied(false), COPIED_RESET_MS)
    } catch {
      // Clipboard access can be blocked by the browser; the button simply stays as it was.
    }
  }

  return (
    <WaitlistStep
      icon={<Check size={30} strokeWidth={2.5} aria-hidden="true" />}
      title={`You're on the list, ${entry.firstName}!`}
      subtitle={
        <>
          We'll email <strong>{entry.email}</strong> as soon as Autowave opens in {entry.city}.
        </>
      }
      action={
        <>
          <Button variant="secondary" onClick={copyInviteLink}>
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Link copied' : 'Invite a friend'}
          </Button>
          <Button onClick={onDone}>Done</Button>
        </>
      }
    >
      <ol className="waitlist-success__steps">
        {nextSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </WaitlistStep>
  )
}
