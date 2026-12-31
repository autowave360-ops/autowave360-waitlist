import { createContext, useContext } from 'react'

export const WaitlistContext = createContext(null)

/** @returns {{ openWaitlist: (prefill?: {role?: string, interest?: string, email?: string, city?: string}) => void }} */
export function useWaitlist() {
  const context = useContext(WaitlistContext)
  if (!context) throw new Error('useWaitlist must be used inside <WaitlistProvider>')
  return context
}

/**
 * For data-driven links (nav, footer): a link with a `waitlist` prefill opens the modal,
 * any other link passes through untouched.
 */
export function useWaitlistLink() {
  const { openWaitlist } = useWaitlist()
  return ({ waitlist, ...link }) => (waitlist ? { onClick: () => openWaitlist(waitlist) } : link)
}
