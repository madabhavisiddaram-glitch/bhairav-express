import { useCallback, useRef, useState } from 'react'
import { submitEnquiry } from './submit'

/**
 * Small form state machine: values, touched/errors, validation on blur + submit,
 * focus-first-invalid, and honest submit status (idle | submitting | success | error).
 */
export function useEnquiryForm({ formName, initial, validators }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [submittedName, setSubmittedName] = useState('')
  const formRef = useRef(null)

  const validateField = useCallback(
    (name, vals) => (validators[name] ? validators[name](vals[name], vals) : ''),
    [validators],
  )

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: validateField(name, { ...values, [name]: value }) } : prev))
  }

  const onBlur = (e) => {
    const { name } = e.target
    if (!(name in validators)) return
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }))
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setStatus('idle')
  }

  const onSubmit = async (e, nameField) => {
    e.preventDefault()
    const next = {}
    Object.keys(validators).forEach((n) => {
      const msg = validateField(n, values)
      if (msg) next[n] = msg
    })
    setErrors(next)
    const firstBad = Object.keys(next)[0]
    if (firstBad) {
      setStatus('idle')
      requestAnimationFrame(() => formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus())
      return
    }
    // Honeypot: silently drop bot submissions without claiming anything to the user.
    if (values['bot-field']) return

    setStatus('submitting')
    try {
      await submitEnquiry(formName, values)
      setSubmittedName(String(values[nameField] || '').trim().split(' ')[0])
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return { values, errors, status, submittedName, formRef, onChange, onBlur, onSubmit, reset, setValues }
}
