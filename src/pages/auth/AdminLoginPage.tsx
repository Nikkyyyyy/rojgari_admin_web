import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MdAdminPanelSettings, MdContentCopy, MdMailOutline } from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthFooterLink } from '../../components/auth/AuthFooterLink'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { CheckboxField } from '../../components/auth/CheckboxField'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import { PasswordField } from '../../components/auth/PasswordField'
import { useMockAdminAuth } from '../../hooks/useMockAdminAuth'
import { mockAdminCredentials } from '../../mocks/adminAuthMockData'
import type { FormMessageState } from '../../types/auth'
import { validateEmail, validatePassword } from '../../utils/authValidation'

interface LoginErrors {
  email?: string
  password?: string
}

interface LoginLocationState {
  from?: string
}

export function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { demoPassword, signIn } = useMockAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    }
    setErrors(nextErrors)
    setMessage(null)
    if (nextErrors.email || nextErrors.password) return

    const signedIn = signIn({ email, password, rememberMe })
    if (!signedIn) {
      setMessage({
        kind: 'error',
        text: 'The demo credentials do not match. Use the email and password shown below.',
      })
      return
    }

    // BACKEND INTEGRATION TODO:
    // Replace this UI-only login handler after the Django backend
    // provides an approved admin authentication endpoint.
    //
    // Expected integration steps:
    // 1. Send the admin email and password through adminAuthService.
    // 2. Handle backend validation and authorization errors.
    // 3. Receive the approved authentication response.
    // 4. Store authentication using the security strategy agreed by the team.
    // 5. Request the authenticated admin profile and permissions.
    // 6. Confirm that the user has an authorized admin role.
    // 7. Redirect the authorized admin to /dashboard.
    //
    // Do not connect components directly to backend URLs.
    // Keep request and response mapping inside the service layer.
    const requestedPath = (location.state as LoginLocationState | null)?.from
    navigate(requestedPath || '/dashboard', { replace: true })
  }

  const fillDemoCredentials = () => {
    setEmail(mockAdminCredentials.email)
    setPassword(demoPassword)
    setErrors({})
    setMessage({ kind: 'info', text: 'Demo credentials filled. Select Sign In to continue.' })
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthPageHeader
          icon={<MdAdminPanelSettings />}
          title="Admin Login"
          description="Sign in to manage the Rojgari platform."
        />
        <section className="demo-credentials" aria-labelledby="demo-credentials-title">
          <div>
            <strong id="demo-credentials-title">Demo admin access</strong>
            <span>Use these local credentials to preview the complete admin flow.</span>
          </div>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>{mockAdminCredentials.email}</dd>
            </div>
            <div>
              <dt>Password</dt>
              <dd>{demoPassword}</dd>
            </div>
          </dl>
          <button type="button" onClick={fillDemoCredentials}>
            <MdContentCopy aria-hidden="true" />
            Use demo credentials
          </button>
          <small>Demo login is kept in memory only and resets when the page is refreshed.</small>
        </section>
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
          <AuthSubmitButton>Sign In</AuthSubmitButton>
        </form>
        <AuthFooterLink
          text="Do not have an admin account?"
          linkText="Create Account"
          to="/signup"
        />
      </AuthCard>
    </AuthLayout>
  )
}
