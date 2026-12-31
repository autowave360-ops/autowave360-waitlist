import { useState } from 'react'
import { ChoiceGroup } from '@/components/form'
import { Button, Stepper } from '@/components/ui'
import { roleOptions, roles, waitlistCopy, waitlistSteps } from '@/data/waitlist'
import WaitlistDetails from './WaitlistDetails'
import WaitlistMedia from './WaitlistMedia'
import WaitlistStep from './WaitlistStep'
import WaitlistSuccess from './WaitlistSuccess'

// Indexes double as the Stepper position; `done` marks every step complete.
const STEP = { role: 0, interest: 1, details: 2, done: 3 }

/** The three-step waitlist sign-up: who you are, what you need, where to reach you. */
export default function WaitlistFlow({ prefill = {}, onDone }) {
  const [role, setRole] = useState(roles[prefill.role] ? prefill.role : null)
  const [interest, setInterest] = useState(prefill.interest ?? null)
  const [step, setStep] = useState(role ? STEP.interest : STEP.role)
  const [entry, setEntry] = useState(null)

  const chooseRole = (nextRole) => {
    setRole(nextRole)
    if (!roles[nextRole].interest.options.includes(interest)) setInterest(null)
  }

  const continueButton = (disabled, next) => (
    <Button disabled={disabled} onClick={() => setStep(next)}>
      Continue
    </Button>
  )

  return (
    <div className="grid h-[min(760px,calc(100dvh-32px))] grid-cols-[minmax(0,37fr)_minmax(0,63fr)] to-860:flex to-860:h-auto to-860:max-h-[calc(100dvh-32px)] to-860:flex-col to-600:max-h-[calc(100dvh-24px)]">
      <WaitlistMedia pitch={role ? roles[role].pitch : waitlistCopy.pitch} />

      <div className="flex min-h-0 flex-col overflow-y-auto px-18 pt-12 pb-11 to-860:px-10 to-860:pt-22 to-860:pb-10 to-600:px-5 to-600:pt-18 to-600:pb-7">
        <Stepper className="mx-auto mb-11 w-full max-w-[520px] to-600:mb-9" steps={waitlistSteps} current={step} />

        {step === STEP.role && (
          <WaitlistStep key="role" {...waitlistCopy.role} action={continueButton(!role, STEP.interest)}>
            <ChoiceGroup
              name="role"
              label={waitlistCopy.role.title}
              options={roleOptions}
              value={role}
              onChange={chooseRole}
            />
          </WaitlistStep>
        )}

        {step === STEP.interest && (
          <WaitlistStep
            key="interest"
            title={roles[role].interest.label}
            subtitle={roles[role].interest.hint}
            onBack={() => setStep(STEP.role)}
            action={continueButton(!interest, STEP.details)}
          >
            <ChoiceGroup
              name="interest"
              label={roles[role].interest.label}
              options={roles[role].interest.options}
              value={interest}
              onChange={setInterest}
            />
          </WaitlistStep>
        )}

        {step === STEP.details && (
          <WaitlistDetails
            role={role}
            interest={interest}
            prefill={prefill}
            onBack={() => setStep(STEP.interest)}
            onSuccess={(joined) => {
              setEntry(joined)
              setStep(STEP.done)
            }}
          />
        )}

        {step === STEP.done && <WaitlistSuccess entry={entry} onDone={onDone} />}
      </div>
    </div>
  )
}
