import { useState } from 'react'
import type { FormEvent } from 'react'
import { MdAdminPanelSettings, MdMailOutline, MdPersonOutline, MdPhone } from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthFooterLink } from '../../components/auth/AuthFooterLink'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { AuthPageHeader } from '../../components/auth/AuthPageHeader'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { CheckboxField } from '../../components/auth/CheckboxField'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import { PasswordField } from '../../components/auth/PasswordField'
import type { FormMessageState } from '../../types/auth'
import {
  validateConfirmation,
  validateEmail,
  validateFullName,
  validateNepalMobile,
  validatePassword,
} from '../../utils/authValidation'

interface SignupErrors {
  fullName?: string
  email?: string
  phoneNumber?: string
  password?: string
  confirmPassword?: string
  acceptsTerms?: string
}

export function AdminSignupPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptsTerms, setAcceptsTerms] = useState(false)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(null)

  const clearFieldError = (field: keyof SignupErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setMessage(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedPhoneNumber = phoneNumber.trim()
    setPhoneNumber(normalizedPhoneNumber)
    const nextErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      phoneNumber: validateNepalMobile(normalizedPhoneNumber),
      password: validatePassword(password),
      confirmPassword: validateConfirmation(confirmPassword, password),
      acceptsTerms: acceptsTerms ? '' : 'You must accept the terms and privacy notice.',
    }
    setErrors(nextErrors)
    setMessage(null)
    if (Object.values(nextErrors).some(Boolean)) return

    // BACKEND INTEGRATION TODO:
    // Admin account creation must be restricted by the backend.
    //
    // Recommended integration:
    // 1. Use an invitation-only flow, or require authorization
    //    from an existing super-admin.
    // 2. Submit admin details through a protected admin-creation endpoint.
    // 3. Validate uniqueness and password policy on the backend.
    // 4. Assign only approved roles and permissions.
    // 5. Record an admin audit event.
    // 6. Return safe backend validation errors.
    //
    // Do not reuse customer or worker signup endpoints.
    // Do not enable unrestricted public admin registration.
    setMessage({
      kind: 'success',
      text: 'Signup form validated. Backend integration pending.',
    })
  }

  return (
    <AuthLayout pageClassName="auth-layout--signup">
      <AuthCard>
        <AuthPageHeader
          icon={<MdAdminPanelSettings />}
          title="Create Admin Account"
          description="Create an account to access the Rojgari administration portal."
        />
        <div className="signup-notice">
          Admin creation is a UI preview. Production access must be restricted by the backend.
        </div>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormField
            label="Full Name"
            name="full-name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value)
              clearFieldError('fullName')
            }}
            placeholder="Enter your full name"
            autoComplete="name"
            icon={<MdPersonOutline aria-hidden="true" />}
            error={errors.fullName}
          />
          <FormField
            label="Email Address"
            name="signup-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              clearFieldError('email')
            }}
            placeholder="Enter your admin email"
            autoComplete="email"
            icon={<MdMailOutline aria-hidden="true" />}
            error={errors.email}
          />
          <FormField
            label="Phone Number"
            name="phone-number"
            type="tel"
            value={phoneNumber}
            onChange={(event) => {
              setPhoneNumber(event.target.value)
              clearFieldError('phoneNumber')
            }}
            onBlur={() => setPhoneNumber((current) => current.trim())}
            placeholder="98XXXXXXXX"
            autoComplete="tel-national"
            inputMode="numeric"
            maxLength={10}
            icon={<MdPhone aria-hidden="true" />}
            prefix="+977"
            error={errors.phoneNumber}
          />
          <PasswordField
            label="Password"
            name="signup-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              clearFieldError('password')
            }}
            placeholder="Create a secure password"
            autoComplete="new-password"
            hint="Use at least 8 characters."
            error={errors.password}
          />
          <PasswordField
            label="Confirm Password"
            name="signup-confirm-password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value)
              clearFieldError('confirmPassword')
            }}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
          <CheckboxField
            id="accept-terms"
            checked={acceptsTerms}
            onChange={(event) => {
              setAcceptsTerms(event.target.checked)
              clearFieldError('acceptsTerms')
            }}
            error={errors.acceptsTerms}
          >
            I agree to the Terms of Use and Privacy Notice.
          </CheckboxField>
          <FormMessage message={message} />
          <AuthSubmitButton>Create Account</AuthSubmitButton>
        </form>
        <AuthFooterLink
          text="Already have an admin account?"
          linkText="Sign In"
          to="/login"
        />
      </AuthCard>
    </AuthLayout>
  )
}
