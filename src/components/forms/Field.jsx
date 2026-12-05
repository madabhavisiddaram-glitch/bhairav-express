import { AlertCircle } from 'lucide-react'

const base =
  'w-full rounded-sm border bg-white px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-ink/40 transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-orange'

/** Accessible labelled input / select / textarea with inline error. */
export default function Field({
  formId,
  name,
  label,
  type = 'text',
  options,
  error,
  required,
  suffix,
  rows = 4,
  className = '',
  ...rest
}) {
  const id = `${formId}-${name}`
  const errId = `${id}-error`
  const common = {
    id,
    name,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errId : undefined,
    required: required || undefined,
    className: `${base} ${error ? 'border-red-600' : 'border-navy/20'} ${suffix ? 'pr-14' : ''}`,
    ...rest,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-navy">
        {label}
        {required && (
          <span className="text-red-600" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <div className="relative">
        {type === 'select' ? (
          <select {...common}>
            <option value="">Select…</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : type === 'textarea' ? (
          <textarea rows={rows} {...common} />
        ) : (
          <input type={type} {...common} />
        )}
        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-ink/50">
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p id={errId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-red-700">
          <AlertCircle size={15} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}
