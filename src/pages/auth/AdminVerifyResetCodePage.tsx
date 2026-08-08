import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MdArrowBack, MdMarkEmailRead } from 'react-icons/md'
import { extractErrorMessage } from '../../api/extractErrorMessage'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormMessage } from '../../components/auth/FormMessage'
import { OtpInput } from '../../components/auth/OtpInput'
import { OtpResendControl } from '../../components/auth/OtpResendControl'
import {
  AdminResendOtpCooldownError,
  resendAdminPasswordResetOtp,
  verifyAdminResetCode,
} from '../../services/adminAuthService'
import type { FormMessageState } from '../../types/auth'
import { validateResetCode } from '../../utils/authValidation'

interface VerifyResetCodeLocationState {
  email?: string
  expiresIn?: number
}

export function AdminVerifyResetCodePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { email, expiresIn } = (location.state as VerifyResetCodeLocationState | null) ?? {}

  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isTimerPaused, setIsTimerPaused] = useState(false)

  if (!email) {
    return (
      <AuthLayout>
        <AuthCard>
          <AuthPageHeader
            icon={<MdMarkEmailRead />}
            title="Verify Reset Code"
            description="Start the password recovery process again to receive a verification code."
          />
          <Link className="secondary-action" to="/forgot-password">
            Go to Forgot Password
          </Link>
          <Link className="auth-back-link" to="/login">
            <MdArrowBack aria-hidden="true" /> Back to Sign In
          </Link>
        </AuthCard>
      </AuthLayout>
    )
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateResetCode(code)
    setCodeError(nextError)
    setMessage(null)
    if (nextError) return

    setIsSubmitting(true)
    try {
      await verifyAdminResetCode({ email, code })
      setIsTimerPaused(true)
      navigate('/reset-password', { state: { email } })
    } catch (error) {
      setMessage({ kind: 'error', text: extractErrorMessage(error, 'Could not verify the code.') })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResend = async () => {
    setCode('')
    setCodeError('')
    setMessage(null)
    try {
      await resendAdminPasswordResetOtp({ email })
      setMessage({ kind: 'info', text: 'A new code has been sent to your email.' })
    } catch (error) {
      if (error instanceof AdminResendOtpCooldownError) {
        setMessage({ kind: 'info', text: error.message })
        return
      }
      setMessage({ kind: 'error', text: extractErrorMessage(error, 'Could not resend the code.') })
    }
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdMarkEmailRead />}
          title="Verify Reset Code"
          description={`Enter the verification code sent to ${email}.`}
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
              }}
              error={codeError}
            />
          </div>
          <div className="verify-actions">
            <OtpResendControl onResend={handleResend} durationSeconds={expiresIn ?? 180} paused={isTimerPaused} />
            <Link to="/forgot-password">Change Email</Link>
          </div>
          <FormMessage message={message} />
          <AuthSubmitButton isProcessing={isSubmitting}>Verify Code</AuthSubmitButton>
        </form>
        <Link className="auth-back-link" to="/login">
          <MdArrowBack aria-hidden="true" /> Back to Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  )
}
