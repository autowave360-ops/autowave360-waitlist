import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Modal } from '@/components/ui'
import { roles } from '@/data/waitlist'
import { WAITLIST_QUERY } from '@/router/paths'
import WaitlistFlow from './WaitlistFlow'
import { WaitlistContext } from './waitlistContext'

/** Owns the single waitlist modal and lets any component open it through `useWaitlist()`. */
export default function WaitlistProvider({ children }) {
  // `session` remounts the flow on every open, so each visit starts from a clean form.
  const [modal, setModal] = useState({ open: false, prefill: {}, session: 0 })
  const [searchParams, setSearchParams] = useSearchParams()

  const openWaitlist = useCallback(
    (prefill = {}) => setModal(({ session }) => ({ open: true, prefill, session: session + 1 })),
    [],
  )
  const closeWaitlist = useCallback(() => setModal((current) => ({ ...current, open: false })), [])

  // Invite links (?join or ?join=mechanic) open the modal, then the param is tidied from the URL.
  useEffect(() => {
    if (!searchParams.has(WAITLIST_QUERY)) return

    const role = searchParams.get(WAITLIST_QUERY)
    openWaitlist(roles[role] ? { role } : {})
    setSearchParams(
      (params) => {
        params.delete(WAITLIST_QUERY)
        return params
      },
      { replace: true, preventScrollReset: true },
    )
  }, [searchParams, setSearchParams, openWaitlist])

  const value = useMemo(() => ({ openWaitlist }), [openWaitlist])

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      <Modal open={modal.open} onClose={closeWaitlist} label="Join the Autowave waitlist">
        <WaitlistFlow key={modal.session} prefill={modal.prefill} onDone={closeWaitlist} />
      </Modal>
    </WaitlistContext.Provider>
  )
}
