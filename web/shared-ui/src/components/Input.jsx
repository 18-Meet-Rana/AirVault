import { useId } from 'react'

export default function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
  helperText,
  className = '',
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const description = error || helperText

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
          {required && <span aria-hidden="true" className="ml-1 text-rose-600">*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={description ? messageId : undefined}
        className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 sm:text-sm ${error ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-600/20' : 'border-slate-300'} ${className}`}
        {...props}
      />
      {description && (
        <p
          id={messageId}
          className={`mt-1.5 text-sm ${error ? 'text-rose-700' : 'text-slate-500'}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

