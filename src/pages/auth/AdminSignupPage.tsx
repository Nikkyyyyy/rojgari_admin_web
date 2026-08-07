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
import { extractErrorMessage } from '../../api/extractErrorMessage'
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
import {
  AdminCreateValidationError,
  createAdmin,
  verifyAdminOtp,
} from '../../services/adminAuthService'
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
  const [isSubmittingDetails, setIsSubmittingDetails] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => {
    document.getElementById('admin-main-content')?.scrollIntoView({ block: 'start' })
  }, [step])

  const clearFieldError = (field: keyof SignupErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setMessage(null)
  }

  const handleDetailsSubmit = async (event: FormEvent<HTMLFormElement>) => {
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

    setIsSubmittingDetails(true)
    try {
      await createAdmin({
        fullName,
        email,
        phoneNumber: normalizedPhoneNumber,
        password,
        confirmPassword,
        acceptsTerms,
      })
      setStep('verification')
      setVerificationCode('')
      setVerificationCodeError('')
      setIsVerificationTimerPaused(false)
      setMessage({
        kind: 'info',
        text: 'Verification code sent. Check the new admin email.',
      })
    } catch (error) {
      if (error instanceof AdminCreateValidationError) {
        const { phone_number: phoneNumberError, email: emailError } = error.fieldErrors
        if (phoneNumberError || emailError) {
          setErrors((current) => ({
            ...current,
            phoneNumber: phoneNumberError ?? current.phoneNumber,
            email: emailError ?? current.email,
          }))
        } else {
          setMessage({ kind: 'error', text: error.message })
        }
      } else {
        setMessage({ kind: 'error', text: extractErrorMessage(error) })
      }
    } finally {
      setIsSubmittingDetails(false)
    }
  }

  const handleVerificationSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = validateResetCode(verificationCode)
    setVerificationCodeError(nextError)
    setMessage(null)
    if (nextError) return

    setIsVerifying(true)
    try {
      await verifyAdminOtp({ phoneNumber, otp: verificationCode })
      setMessage({
        kind: 'success',
        text: 'Admin account created successfully.',
      })
      setTimeout(() => {
        setStep('details')
        setFullName('')
        setEmail('')
        setPhoneNumber('')
        setPassword('')
        setConfirmPassword('')
        setAcceptsTerms(false)
        setErrors({})
        setVerificationCode('')
        setVerificationCodeError('')
        setIsVerificationTimerPaused(false)
        setMessage(null)
      }, 1500)
    } catch (error) {
      setMessage({ kind: 'error', text: extractErrorMessage(error) })
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResendCode = () => {
    // BACKEND INTEGRATION TODO:
    // No resend endpoint has been provided for admin OTP verification yet.
    // Request a new admin-creation code and respect backend cooldown and rate limits
    // once one exists.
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
                <AuthSubmitButton isProcessing={isSubmittingDetails}>
                  Send Verification Code
                </AuthSubmitButton>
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
                <AuthSubmitButton isProcessing={isVerifying}>
                  Verify &amp; Create Account
                </AuthSubmitButton>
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
