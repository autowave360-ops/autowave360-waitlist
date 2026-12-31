const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/

export const required = (message) => (value) => (String(value ?? '').trim() ? null : message)

export const isEmail = (message) => (value) => (!value || EMAIL_PATTERN.test(value) ? null : message)

// Optional field: only validated when something has been typed.
export const isPhone = (message) => (value) => (!value || PHONE_PATTERN.test(value) ? null : message)

export const minLength = (length, message) => (value) => (String(value ?? '').length >= length ? null : message)

export const isChecked = (message) => (value) => (value === true ? null : message)

// Turns { field: [rule, ...] } into a function that returns { field: firstErrorMessage }.
export function createValidator(schema) {
  return (values) =>
    Object.entries(schema).reduce((errors, [field, rules]) => {
      const error = rules.map((rule) => rule(values[field], values)).find(Boolean)
      if (error) errors[field] = error
      return errors
    }, {})
}
