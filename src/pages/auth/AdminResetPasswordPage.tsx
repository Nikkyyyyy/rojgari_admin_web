import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MdArrowBack, MdPassword } from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { FormMessage } from '../../components/auth/FormMessage'
import { PasswordField } from '../../components/auth/PasswordField'
import type { FormMessageState } from '../../types/auth'
import { validateConfirmation, validatePassword } from '../../utils/authValidation'

interface ResetPasswordErrors {
  password?: string
  confirmPassword?: string
}

export function AdminResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<ResetPasswordErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [isValidated, setIsValidated] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      password: validatePassword(password),
      confirmPassword: validateConfirmation(confirmPassword, password),
    }
    setErrors(nextErrors)
    setMessage(null)
    setIsValidated(false)
    if (nextErrors.password || nextErrors.confirmPassword) return

    // BACKEND INTEGRATION TODO:
    // Submit the new password together with the backend-approved
    // reset token or verified recovery session.
    //
    // The backend must:
    // 1. Validate the reset authorization.
    // 2. Enforce password policy.
    // 3. Hash and save the new password.
    // 4. Invalidate the reset token or code.
    // 5. Invalidate existing sessions if required.
    // 6. Return a safe success or validation response.
    setIsValidated(true)
    setMessage({
      kind: 'success',
      text: 'Password form validated. Backend reset confirmation pending.',
    })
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
              setIsValidated(false)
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
              setIsValidated(false)
            }}
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
          <FormMessage message={message} />
          <AuthSubmitButton>Reset Password</AuthSubmitButton>
          {isValidated && (
            <Link className="secondary-action" to="/login">
              Return to Sign In
            </Link>
          )}
        </form>
        <Link className="auth-back-link" to="/login">
          <MdArrowBack aria-hidden="true" /> Back to Sign In
        </Link>
      </AuthCard>
    </AuthLayout>
  )
}
