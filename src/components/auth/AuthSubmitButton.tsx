import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface AuthSubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  isProcessing?: boolean
}

export function AuthSubmitButton({
  children,
  isProcessing = false,
  disabled,
  ...buttonProps
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      className="auth-submit-button"
      disabled={disabled || isProcessing}
      aria-busy={isProcessing}
      {...buttonProps}
    >
      {isProcessing && <span className="auth-submit-button__spinner" aria-hidden="true" />}
      <span>{isProcessing ? 'Processing…' : children}</span>
    </button>
  )
}
