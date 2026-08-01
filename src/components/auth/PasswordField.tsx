import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { MdLockOutline, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormField } from './FormField'

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  name: string
  error?: string
  hint?: string
}

export function PasswordField({
  label,
  name,
  error,
  hint,
  ...inputProps
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <FormField
      label={label}
      name={name}
      error={error}
      hint={hint}
      type={isVisible ? 'text' : 'password'}
      icon={<MdLockOutline aria-hidden="true" />}
      suffix={
        <button
          type="button"
          className="password-toggle"
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          {isVisible ? <MdVisibilityOff /> : <MdVisibility />}
        </button>
      }
      {...inputProps}
    />
  )
}
