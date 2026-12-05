import { useId, useMemo } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, MessageCircle, Phone, Send } from 'lucide-react'
import Field from './Field'
import Button from '../Button'
import { useEnquiryForm } from '../../lib/useEnquiryForm'
import { enquiryToWhatsApp } from '../../lib/submit'
import { SITE } from '../../config/site'

/**
 * Config-driven enquiry form.
 * fields: [{ name, label, type, span: 1|2, validate, options, required, ...inputProps }]
 */
export default function EnquiryForm({ formName, fields, initial, nameField, whatsappTitle, submitLabel }) {
  const formId = useId().replace(/:/g, '')
  const validators = useMemo(
    () => Object.fromEntries(fields.filter((f) => f.validate).map((f) => [f.name, f.validate])),
    [fields],
  )
  const form = useEnquiryForm({ formName, initial: { 'bot-field': '', ...initial }, validators })
  const { values, errors, status, submittedName } = form

  const whatsappHref = enquiryToWhatsApp(
    whatsappTitle,
    fields.map((f) => [f.label, values[f.name]]),
  )

  if (status === 'success') {
    return (
      <div role="status" className="py-8 text-center sm:py-14">
        <CheckCircle2 size={56} className="mx-auto text-orange" aria-hidden="true" />
        <h3 className="mt-6 text-2xl font-extrabold">Thank you{submittedName ? `, ${submittedName}` : ''}.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/75">
          Your enquiry has been submitted to the Bhairav Express team. We will review the details and get in touch with you.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={`tel:${SITE.phoneTel}`} variant="outlineNavy" icon={Phone} arrow={false}>
            Call {SITE.phoneDisplay}
          </Button>
          <Button variant="navy" arrow={false} onClick={form.reset}>
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form ref={form.formRef} onSubmit={(e) => form.onSubmit(e, nameField)} noValidate aria-label={`${formName} enquiry form`}>
      {/* honeypot */}
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" value={values['bot-field']} onChange={form.onChange} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ validate, span, ...f }) => (
          <Field
            key={f.name}
            formId={formId}
            {...f}
            value={values[f.name]}
            error={errors[f.name]}
            onChange={form.onChange}
            onBlur={form.onBlur}
            className={span === 2 ? 'sm:col-span-2' : ''}
          />
        ))}
      </div>

      {status === 'error' && (
        <div role="alert" className="mt-6 flex gap-3 border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900">
          <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">We couldn&rsquo;t send your enquiry automatically.</p>
            <p className="mt-1 leading-relaxed">
              Nothing has been submitted. Please try again, call us on{' '}
              <a href={`tel:${SITE.phoneTel}`} className="font-bold underline">
                {SITE.phoneDisplay}
              </a>
              , or send these details on WhatsApp below.
            </p>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === 'submitting'} arrow={false} icon={status === 'submitting' ? Loader2 : Send} className="sm:min-w-[13rem]">
          {status === 'submitting' ? 'Sending…' : submitLabel}
        </Button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 py-2 text-sm font-extrabold text-navy underline-offset-4 hover:text-orange-700 hover:underline"
        >
          <MessageCircle size={18} aria-hidden="true" /> Or send these details on WhatsApp
        </a>
      </div>
      <p className="mt-4 text-xs text-ink/55">Fields marked * are required. We use your details only to respond to your enquiry.</p>
    </form>
  )
}
