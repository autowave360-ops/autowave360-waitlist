import { Mail, MapPin, Phone } from 'lucide-react'
import { Checkbox, SelectField, TextField } from '@/components/form'
import { Button } from '@/components/ui'
import { countries } from '@/data/countries'
import { legalLinks, waitlistCopy } from '@/data/waitlist'
import { useForm } from '@/hooks'
import { joinWaitlist } from '@/services/waitlistService'
import WaitlistStep from './WaitlistStep'
import { getInitialValues, validateWaitlist } from './waitlistSchema'

/** Final step: contact details, then the sign-up is sent along with the earlier choices. */
export default function WaitlistDetails({ role, interest, prefill, onBack, onSuccess }) {
  const { register, registerCheckbox, handleSubmit, isSubmitting } = useForm({
    initialValues: getInitialValues(prefill),
    validate: validateWaitlist,
    onSubmit: async (values) => onSuccess(await joinWaitlist({ role, interest, ...values })),
  })

  return (
    <form onSubmit={handleSubmit} noValidate>
      <WaitlistStep
        {...waitlistCopy.details}
        compact
        onBack={onBack}
        action={
          <Button type="submit" loading={isSubmitting}>
            Join waitlist
          </Button>
        }
      >
        <div className="grid grid-cols-[1fr_1fr] gap-4 to-600:grid-cols-[1fr] to-600:gap-0">
          <TextField label="First name" autoComplete="given-name" {...register('firstName')} />
          <TextField label="Last name" autoComplete="family-name" {...register('lastName')} />
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-4 to-600:grid-cols-[1fr] to-600:gap-0">
          <TextField type="email" label="Email" icon={Mail} autoComplete="email" {...register('email')} />
          <TextField
            type="tel"
            label="Phone (optional)"
            icon={Phone}
            autoComplete="tel"
            placeholder="+234 800 000 0000"
            {...register('phone')}
          />
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-4 to-600:grid-cols-[1fr] to-600:gap-0">
          <SelectField label="Country" options={countries} autoComplete="country-name" {...register('country')} />
          <TextField label="City" icon={MapPin} autoComplete="address-level2" {...register('city')} />
        </div>

        <Checkbox {...registerCheckbox('terms')}>
          I agree to the <a href={legalLinks.terms.href}>{legalLinks.terms.label}</a> and{' '}
          <a href={legalLinks.privacy.href}>{legalLinks.privacy.label}</a>, and I'm happy to receive launch updates.
        </Checkbox>
      </WaitlistStep>
    </form>
  )
}
