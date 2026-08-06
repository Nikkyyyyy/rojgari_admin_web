import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  MdAdminPanelSettings,
  MdMailOutline,
  MdMarkEmailRead,
  MdPeopleOutline,
  MdPersonOutline,
  MdPhone,
  MdVerifiedUser,
} from 'react-icons/md'
import { AuthCard } from '../../components/auth/AuthCard'
import { AuthLogo } from '../../components/auth/AuthLogo'
import { AuthSubmitButton } from '../../components/auth/AuthSubmitButton'
import { CheckboxField } from '../../components/auth/CheckboxField'
import { FormField } from '../../components/auth/FormField'
import { FormMessage } from '../../components/auth/FormMessage'
import { OtpInput } from '../../components/auth/OtpInput'
import { OtpResendControl } from '../../components/auth/OtpResendControl'
import { PasswordField } from '../../components/auth/PasswordField'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import type { FormMessageState } from '../../types/auth'
import {
  validateConfirmation,
  validateEmail,
  validateFullName,
  validateNepalMobile,
  validatePassword,
  validateResetCode,
} from '../../utils/authValidation'

interface SignupErrors {
  fullName?: string
  email?: string
  phoneNumber?: string
  password?: string
  confirmPassword?: string
  acceptsTerms?: string
}

type SignupStep = 'details' | 'verification'

export function AdminSignupPage() {
  const [step, setStep] = useState<SignupStep>('details')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptsTerms, setAcceptsTerms] = useState(false)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [verificationCode, setVerificationCode] = useState('')
  const [verificationCodeError, setVerificationCodeError] = useState('')
  const [isVerificationTimerPaused, setIsVerificationTimerPaused] = useState(false)

  useEffect(() => {
    document.getElementById('admin-main-content')?.scrollIntoView({ block: 'start' })
  }, [step])

  const clearFieldError = (field: keyof SignupErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setMessage(null)
  }

  const handleDetailsSubmit = (event: FormEvent<HTMLFormElement>) => {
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
    // Request an admin-creation verification code from the protected backend.
    //
    // The backend must validate the pending admin details, ensure the current
    // admin is authorized, generate a short-lived code, and send it to the new
    // admin email. Do not create the account before code verification succeeds.
    //
    // Do not reuse customer or worker signup endpoints.
    // Do not enable unrestricted public admin registration.
    setStep('verification')
    setVerificationCode('')
    setVerificationCodeError('')
    setIsVerificationTimerPaused(false)
    setMessage({
      kind: 'info',
      text: 'Account details validated. Verification code delivery requires backend integration.',
    })
  }

  const handleVerificationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateResetCode(verificationCode)
    setVerificationCodeError(nextError)
    setMessage(null)
    if (nextError) return

    // BACKEND INTEGRATION TODO:
    // Submit the pending admin details and verification code together through
    // the protected admin-creation endpoint. The backend must validate code
    // ownership, expiration, attempt limits and one-time usage before creating
    // the account and recording the admin audit event.
    setIsVerificationTimerPaused(true)
    setMessage({
      kind: 'success',
      text: 'Verification code format accepted. Backend verification and account creation pending.',
    })
  }

  const handleResendCode = () => {
    // BACKEND INTEGRATION TODO:
    // Request a new admin-creation code and respect backend cooldown and rate limits.
    setVerificationCode('')
    setVerificationCodeError('')
    setIsVerificationTimerPaused(false)
    setMessage({ kind: 'info', text: 'Code resend requires backend integration.' })
  }

  const handleChangeDetails = () => {
    setStep('details')
    setVerificationCode('')
    setVerificationCodeError('')
    setIsVerificationTimerPaused(false)
    setMessage(null)
  }

  return (
    <>
      <AdminPageHeader
        title="Create Admin Account"
        description={
          step === 'details'
            ? 'Add a new administrator to the Rojgari administration portal.'
            : 'Verify the new administrator email before creating the account.'
        }
      />
      <div className="admin-account-creation">
        <AuthCard>
          {step === 'details' ? (
            <>
              <div className="signup-notice">
                Admin creation is a UI preview. Production access must be restricted by the backend.
              </div>
              <form className="auth-form" onSubmit={handleDetailsSubmit} noValidate>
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
                <AuthSubmitButton>Send Verification Code</AuthSubmitButton>
              </form>
            </>
          ) : (
            <>
              <div className="admin-account-verification__notice">
                <span aria-hidden="true">
                  <MdMarkEmailRead />
                </span>
                <div>
                  <strong>Check the new admin email</strong>
                  <p>
                    Enter the 6-digit verification code sent to <b>{email.trim()}</b>.
                  </p>
                </div>
              </div>
              <form className="auth-form" onSubmit={handleVerificationSubmit} noValidate>
                <div className="otp-section">
                  <div className="otp-section__label">6-digit verification code</div>
                  <OtpInput
                    value={verificationCode}
                    onChange={(nextCode) => {
                      setVerificationCode(nextCode)
                      setVerificationCodeError('')
                      setMessage(null)
                    }}
                    error={verificationCodeError}
                  />
                </div>
                <div className="verify-actions">
                  <button className="text-action" type="button" onClick={handleChangeDetails}>
                    Change Details
                  </button>
                  <OtpResendControl
                    onResend={handleResendCode}
                    paused={isVerificationTimerPaused}
                  />
                </div>
                <FormMessage message={message} />
                <AuthSubmitButton>Verify &amp; Create Account</AuthSubmitButton>
              </form>
            </>
          )}
        </AuthCard>
        <aside className="admin-account-creation__brand" aria-label="Admin account guidance">
          <div className="admin-account-creation__brand-content">
            <AuthLogo />
            <div className="admin-account-creation__visual" aria-hidden="true">
              <span className="admin-account-creation__visual-ring" />
              <span className="admin-account-creation__visual-icon">
                <MdAdminPanelSettings />
              </span>
              <span className="admin-account-creation__visual-badge admin-account-creation__visual-badge--verified">
                <MdVerifiedUser />
              </span>
              <span className="admin-account-creation__visual-badge admin-account-creation__visual-badge--people">
                <MdPeopleOutline />
              </span>
            </div>
            <p className="admin-account-creation__eyebrow">Secure administration</p>
            <h2>Grow your admin team with confidence.</h2>
            <p className="admin-account-creation__description">
              Give trusted team members access to help manage workers, bookings, and platform
              operations.
            </p>
            <ul className="admin-account-creation__benefits">
              <li>
                <MdVerifiedUser aria-hidden="true" />
                <span>
                  <strong>Protected access</strong>
                  <small>Only signed-in administrators can start account creation.</small>
                </span>
              </li>
              <li>
                <MdPeopleOutline aria-hidden="true" />
                <span>
                  <strong>Centralized management</strong>
                  <small>Verify each new administrator email with a one-time code.</small>
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
