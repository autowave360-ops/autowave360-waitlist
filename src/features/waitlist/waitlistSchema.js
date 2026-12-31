import { DEFAULT_COUNTRY } from '@/data/countries'
import { createValidator, isChecked, isEmail, isPhone, required } from '@/utils/validators'

/** Starting values for the details step, reusing anything the visitor already gave us. */
export function getInitialValues(prefill = {}) {
  return {
    firstName: '',
    lastName: '',
    email: prefill.email ?? '',
    phone: '',
    country: DEFAULT_COUNTRY,
    city: prefill.city ?? '',
    terms: false,
  }
}

// Order matters: the first failing field receives focus on submit.
export const validateWaitlist = createValidator({
  firstName: [required('Enter your first name.')],
  lastName: [required('Enter your last name.')],
  email: [required('Enter your email address.'), isEmail('Enter a valid email address.')],
  phone: [isPhone('Enter a valid phone number.')],
  city: [required('Enter your city.')],
  terms: [isChecked('Please accept the terms to continue.')],
})
