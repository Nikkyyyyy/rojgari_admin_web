import { useRef } from 'react'
import type { ClipboardEvent, KeyboardEvent } from 'react'

interface OtpInputProps {
  value: string
  onChange: (value: string) => void
  error?: string
}

const codeLength = 6

export function OtpInput({ value, onChange, error }: OtpInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const digits = Array.from({ length: codeLength }, (_, index) => value[index] ?? '')
  const errorId = 'verification-code-error'

  const updateDigit = (index: number, nextValue: string) => {
    const digit = nextValue.replace(/\D/g, '').slice(-1)
    const nextDigits = [...digits]
    nextDigits[index] = digit
    onChange(nextDigits.join(''))
    if (digit && index < codeLength - 1) inputRefs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      if (!digits[index] && index > 0) inputRefs.current[index - 1]?.focus()
      return
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      inputRefs.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowRight' && index < codeLength - 1) {
      event.preventDefault()
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const pastedCode = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, codeLength)
    if (!pastedCode) return
    event.preventDefault()
    onChange(pastedCode)
    inputRefs.current[Math.min(pastedCode.length, codeLength) - 1]?.focus()
  }

  return (
    <div className="otp-field">
      <div
        className={`otp-inputs${error ? ' otp-inputs--error' : ''}`}
        role="group"
        aria-label="Six-digit verification code"
        onPaste={handlePaste}
      >
        {digits.map((digit, index) => (
          <label className="otp-input" key={index}>
            <span className="sr-only">Digit {index + 1}</span>
            <input
              ref={(node) => {
                inputRefs.current[index] = node
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={digit}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
            />
          </label>
        ))}
      </div>
      <div className="otp-field__support" aria-live="polite">
        {error && (
          <span id={errorId} className="form-field__error">
            {error}
          </span>
        )}
      </div>
    </div>
  )
}
