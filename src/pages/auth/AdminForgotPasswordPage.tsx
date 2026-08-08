import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdArrowBack, MdLockReset, MdMailOutline } from 'react-icons/md'
import { extractErrorMessage } from '../../api/extractErrorMessage'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import { requestAdminPasswordReset } from '../../services/adminAuthService'
import type { FormMessageState } from '../../types/auth'
import { validateEmail } from '../../utils/authValidation'

export function AdminForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateEmail(email)
    setEmailError(nextError)
    setMessage(null)
    if (nextError) return

    const trimmedEmail = email.trim()
    setIsSubmitting(true)
    try {
      const result = await requestAdminPasswordReset({ email: trimmedEmail })
      navigate('/verify-reset-code', { state: { email: trimmedEmail, expiresIn: result.expiresIn } })
    } catch (error) {
      setMessage({ kind: 'error', text: extractErrorMessage(error, 'Could not send the reset code.') })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdLockReset />}
          title="Forgot Password?"
          description="Enter your admin email address and we will send a password recovery code."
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
            }}
            placeholder="Enter your admin email"
            autoComplete="email"
            icon={<MdMailOutline aria-hidden="true" />}
            error={emailError}
          />
          <FormMessage message={message} />
          <AuthSubmitButton isProcessing={isSubmitting}>Send Reset Code</AuthSubmitButton>
        </form>
        <Link className="auth-back-link" to="/login">
          <MdArrowBack aria-hidden="true" /> Back to Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  )
}
