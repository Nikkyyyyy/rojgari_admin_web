import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MdArrowBack, MdMarkEmailRead } from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormMessage } from '../../components/auth/FormMessage'
import { OtpInput } from '../../components/auth/OtpInput'
import { OtpResendControl } from '../../components/auth/OtpResendControl'
import type { FormMessageState } from '../../types/auth'
import { validateResetCode } from '../../utils/authValidation'

export function AdminVerifyResetCodePage() {
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isValidated, setIsValidated] = useState(false)
  const [isTimerPaused, setIsTimerPaused] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateResetCode(code)
    setCodeError(nextError)
    setMessage(null)
    setIsValidated(false)
    if (nextError) return

    // BACKEND INTEGRATION TODO:
    // Verify the reset code or token with the backend.
    // The backend must validate:
    // - code ownership
    // - expiration
    // - attempt limits
    // - one-time usage
    //
    // Only navigate to reset-password after the backend confirms success.
    // Do not trust frontend-only code validation.
    setIsTimerPaused(true)
    setIsValidated(true)
    setMessage({
      kind: 'success',
      text: 'Verification code format accepted. Backend verification pending.',
    })
  }

  const handleResend = () => {
    // BACKEND INTEGRATION TODO:
    // Request a new reset code from the backend.
    // Respect backend cooldown and rate-limit information.
    setCode('')
    setCodeError('')
    setMessage({ kind: 'info', text: 'Code resend requires backend integration.' })
    setIsValidated(false)
    setIsTimerPaused(false)
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdMarkEmailRead />}
          title="Verify Reset Code"
          description="Enter the verification code sent to the admin email."
        />
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="otp-section">
            <div className="otp-section__label">6-digit verification code</div>
            <OtpInput
              value={code}
              onChange={(nextCode) => {
                setCode(nextCode)
                setCodeError('')
                setMessage(null)
                setIsValidated(false)
              }}
              error={codeError}
            />
          </div>
          <div className="verify-actions">
            <OtpResendControl onResend={handleResend} paused={isTimerPaused} />
            <Link to="/forgot-password">Change Email</Link>
          </div>
          <FormMessage message={message} />
          <AuthSubmitButton>Verify Code</AuthSubmitButton>
          {isValidated && (
            <div className="demo-action">
              <p>Frontend demonstration: backend verification is required in production.</p>
              <Link className="secondary-action" to="/reset-password">
                Continue to reset password
              </Link>
            </div>
          )}
        </form>
        <Link className="auth-back-link" to="/login">
          <MdArrowBack aria-hidden="true" /> Back to Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  )
}
