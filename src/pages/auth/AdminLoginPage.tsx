import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MdAdminPanelSettings, MdMailOutline } from 'react-icons/md'
import { extractErrorMessage } from '../../api/extractErrorMessage'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { CheckboxField } from '../../components/auth/CheckboxField'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import { PasswordField } from '../../components/auth/PasswordField'
import { useAdminAuth } from '../../hooks/useAdminAuth'
import type { FormMessageState } from '../../types/auth'
import { validateEmail, validatePassword } from '../../utils/authValidation'

interface LoginErrors {
  email?: string
  password?: string
}

interface LoginLocationState {
  from?: string
  passwordChanged?: boolean
}

export function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(() =>
    (location.state as LoginLocationState | null)?.passwordChanged
      ? { kind: 'success', text: 'Password changed successfully. Please sign in with your new password.' }
      : null,
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    }
    setErrors(nextErrors)
    setMessage(null)
    if (nextErrors.email || nextErrors.password) return

    setIsSubmitting(true)
    try {
      await signIn({ email, password, rememberMe })
      const requestedPath = (location.state as LoginLocationState | null)?.from
      navigate(requestedPath || '/dashboard', { replace: true })
    } catch (error) {
      setMessage({ kind: 'error', text: extractErrorMessage(error) })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdAdminPanelSettings />}
          title="Admin Login"
          description="Sign in to manage the Rojgari platform."
        />
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormField
            label="Email Address"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setErrors((current) => ({ ...current, email: undefined }))
              setMessage(null)
            }}
            placeholder="Enter your admin email"
            autoComplete="email"
            icon={<MdMailOutline aria-hidden="true" />}
            error={errors.email}
          />
          <PasswordField
            label="Password"
            name="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setErrors((current) => ({ ...current, password: undefined }))
              setMessage(null)
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
          />
          <div className="auth-form__options">
            <CheckboxField
              id="remember-me"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            >
              Remember me
            </CheckboxField>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
          <FormMessage message={message} />
          <AuthSubmitButton isProcessing={isSubmitting}>Sign In</AuthSubmitButton>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
