import type { ChangeEventHandler, ReactNode } from 'react'

interface CheckboxFieldProps {
  id: string
  checked: boolean
  onChange: ChangeEventHandler<HTMLInputElement>
  children: ReactNode
  error?: string
}

export function CheckboxField({
  id,
  checked,
  onChange,
  children,
  error,
}: CheckboxFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="checkbox-field">
      <label className="checkbox-field__label" htmlFor={id}>
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        />
        <span className="checkbox-field__box" aria-hidden="true" />
        <span>{children}</span>
      </label>
      <div className="checkbox-field__support" aria-live="polite">
        {error && (
          <span id={errorId} className="form-field__error">
            {error}
          </span>
        )}
      </div>
    </div>
  )
}
