import { useMemo, useState } from 'react'

const noErrors = () => ({})

/**
 * Small form state manager.
 * Errors appear once a field is blurred or the form has been submitted.
 * Field ids match their names, so the first invalid field can be focused on submit.
 */
export default function useForm({ initialValues, validate = noErrors, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const errors = useMemo(() => validate(values), [validate, values])

  const visibleError = (name) => (submitted || touched[name] ? errors[name] : undefined)
  const setValue = (name, value) => setValues((prev) => ({ ...prev, [name]: value }))
  const markTouched = (name) => setTouched((prev) => ({ ...prev, [name]: true }))

  const register = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event) => setValue(name, event.target.value),
    onBlur: () => markTouched(name),
    error: visibleError(name),
  })

  const registerCheckbox = (name) => ({
    id: name,
    name,
    checked: values[name],
    onChange: (event) => setValue(name, event.target.checked),
    error: visibleError(name),
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitted(true)

    const [firstInvalid] = Object.keys(errors)
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(values)
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, errors, isSubmitting, register, registerCheckbox, handleSubmit }
}
