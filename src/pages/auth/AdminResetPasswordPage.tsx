import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MdArrowBack, MdPassword } from 'react-icons/md'
import { extractErrorMessage } from '../../api/extractErrorMessage'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormMessage } from '../../components/auth/FormMessage'
import { PasswordField } from '../../components/auth/PasswordField'
import { AdminResetPasswordValidationError, resetAdminPassword } from '../../services/adminAuthService'
import type { FormMessageState } from '../../types/auth'
import { validateConfirmation, validatePassword } from '../../utils/authValidation'

interface ResetPasswordErrors {
  password?: string
  confirmPassword?: string
}

interface ResetPasswordLocationState {
  email?: string
}

export function AdminResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { email } = (location.state as ResetPasswordLocationState | null) ?? {}

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<ResetPasswordErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!email) {
    return (
      <AuthLayout>
        <AuthCard>
          <AuthPageHeader
            icon={<MdPassword />}
            title="Create New Password"
            description="Start the password recovery process again to reset your password."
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
    const nextErrors = {
      password: validatePassword(password),
      confirmPassword: validateConfirmation(confirmPassword, password),
    }
    setErrors(nextErrors)
    setMessage(null)
    if (nextErrors.password || nextErrors.confirmPassword) return

    setIsSubmitting(true)
    try {
      await resetAdminPassword({ email, password, confirmPassword })
      navigate('/login', { replace: true, state: { passwordChanged: true } })
    } catch (error) {
      if (error instanceof AdminResetPasswordValidationError) {
        const { new_password: newPasswordError, confirm_password: confirmPasswordError } = error.fieldErrors
        setErrors({ password: newPasswordError, confirmPassword: confirmPasswordError })
        return
      }
      setMessage({ kind: 'error', text: extractErrorMessage(error, 'Could not reset your password.') })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdPassword />}
          title="Create New Password"
          description="Choose a secure password for the admin account."
        />
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <PasswordField
            label="New Password"
            name="new-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setErrors((current) => ({ ...current, password: undefined }))
              setMessage(null)
            }}
            placeholder="Enter your new password"
            autoComplete="new-password"
            hint="Use at least 8 characters."
            error={errors.password}
          />
          <PasswordField
            label="Confirm New Password"
            name="confirm-new-password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value)
              setErrors((current) => ({ ...current, confirmPassword: undefined }))
              setMessage(null)
            }}
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
          <FormMessage message={message} />
          <AuthSubmitButton isProcessing={isSubmitting}>Reset Password</AuthSubmitButton>
        </form>
        <Link className="auth-back-link" to="/login">
          <MdArrowBack aria-hidden="true" /> Back to Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  )
}
