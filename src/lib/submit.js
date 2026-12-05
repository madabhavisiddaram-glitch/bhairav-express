import { SITE, whatsappUrl } from '../config/site'

/**
 * Submits an enquiry. Never reports success unless a backend actually accepted it.
 *
 * Backends (in order):
 *  1. VITE_FORM_ENDPOINT  – JSON POST to Formspree / Getform / any custom endpoint.
 *  2. Netlify Forms        – automatic on Netlify (static form definitions live in index.html).
 * In local development with no endpoint configured, submission is reported as NOT sent.
 */
export async function submitEnquiry(formName, data) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)

  try {
    let res
    if (endpoint) {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ formName, ...data }),
        signal: controller.signal,
      })
    } else if (import.meta.env.DEV) {
      throw new Error('No form backend is connected in local development.')
    } else {
      res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': formName, 'bot-field': '', ...data }).toString(),
        signal: controller.signal,
      })
    }
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return true
  } finally {
    clearTimeout(timer)
  }
}

/** Builds a WhatsApp link pre-filled with the visitor's enquiry details. */
export function enquiryToWhatsApp(title, lines) {
  const body = lines
    .filter(([, v]) => v && String(v).trim())
    .map(([k, v]) => `${k}: ${String(v).trim()}`)
    .join('\n')
  return whatsappUrl(`Hello ${SITE.name}, ${title}\n\n${body}`)
}

/* ---------- validators (return an error string or '') ---------- */
export const required = (label) => (v) => (String(v ?? '').trim() ? '' : `${label} is required.`)

export const minLength = (label, n) => (v) =>
  String(v ?? '').trim().length >= n ? '' : `${label} should be at least ${n} characters.`

export const indianMobile = (v) => {
  const digits = String(v ?? '').replace(/[\s\-()]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '')
  if (!digits) return 'Phone number is required.'
  return /^[6-9]\d{9}$/.test(digits) ? '' : 'Enter a valid 10-digit Indian mobile number.'
}

export const optionalEmail = (v) => {
  const s = String(v ?? '').trim()
  if (!s) return ''
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? '' : 'Enter a valid email address.'
}

export const positiveNumber = (label) => (v) => {
  const s = String(v ?? '').trim()
  if (!s) return `${label} is required.`
  const n = Number(s)
  return Number.isFinite(n) && n > 0 ? '' : `Enter a valid ${label.toLowerCase()} greater than 0.`
}

export const compose =
  (...fns) =>
  (v, all) => {
    for (const fn of fns) {
      const e = fn(v, all)
      if (e) return e
    }
    return ''
  }
