import type { InputHTMLAttributes, ReactNode } from 'react'

interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label: string
  name: string
  error?: string
  icon?: ReactNode
  prefix?: ReactNode
  suffix?: ReactNode
  hint?: string
}

export function FormField({
  label,
  name,
  error,
  icon,
  prefix,
  suffix,
  hint,
  className = '',
  ...inputProps
}: FormFieldProps) {
  const errorId = `${name}-error`
  const hintId = `${name}-hint`
  const describedBy = error ? errorId : hint ? hintId : undefined

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''} ${className}`}>
      <label htmlFor={name}>{label}</label>
      <div className="form-field__control">
        {icon && <span className="form-field__icon">{icon}</span>}
        {prefix && <span className="form-field__prefix">{prefix}</span>}
        <input
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          {...inputProps}
        />
        {suffix}
      </div>
      <div className="form-field__support" aria-live="polite">
        {error ? (
          <span id={errorId} className="form-field__error">
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className="form-field__hint">
            {hint}
          </span>
        ) : null}
      </div>
    </div>
  )
}
