import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MdArrowBack, MdLockReset, MdMailOutline } from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import type { FormMessageState } from '../../types/auth'
import { validateEmail } from '../../utils/authValidation'

export function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isValidated, setIsValidated] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateEmail(email)
    setEmailError(nextError)
    setMessage(null)
    setIsValidated(false)
    if (nextError) return

    // BACKEND INTEGRATION TODO:
    // Send the email address to the approved password-recovery endpoint.
    // The backend must:
    // 1. Confirm whether recovery is allowed.
    // 2. Generate a secure short-lived reset code or token.
    // 3. Send it using the configured email or SMS provider.
    // 4. Apply rate limiting.
    // 5. Avoid exposing whether an account exists where required.
    //
    // The frontend should display the backend-approved neutral message.
    setIsValidated(true)
    setMessage({
      kind: 'success',
      text: 'Reset request validated. Email delivery requires backend integration.',
    })
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdLockReset />}
          title="Forgot Password?"
          description="Enter your admin email address and we will send password recovery instructions after backend integration."
        />
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormField
            label="Email Address"
            name="recovery-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setEmailError('')
              setMessage(null)
              setIsValidated(false)
            }}
            placeholder="Enter your admin email"
            autoComplete="email"
            icon={<MdMailOutline aria-hidden="true" />}
            error={emailError}
          />
          <FormMessage message={message} />
          <AuthSubmitButton>Send Reset Code</AuthSubmitButton>
          {isValidated && (
            <div className="demo-action">
              <p>Frontend demonstration: this link only previews the next recovery screen.</p>
              <Link className="secondary-action" to="/verify-reset-code">
                Continue to verification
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
