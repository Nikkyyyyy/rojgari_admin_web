import { useState } from 'react'
import type { FormEvent } from 'react'
import { AdminChangePasswordValidationError } from '../../services/adminAuthService'
import type { AdminChangePasswordInput } from '../../types/auth'
import { PasswordField } from '../auth/PasswordField'
import { validateConfirmation, validatePassword } from '../../utils/authValidation'
import { AdminModal } from './AdminModal'

interface ChangePasswordModalProps {
  onClose: () => void
  onSave: (input: AdminChangePasswordInput) => Promise<void>
  onSaved: () => void
}

interface PasswordErrors {
  currentPassword?: string
  newPassword?: string
  confirmPassword?: string
}

export function ChangePasswordModal({ onClose, onSave, onSaved }: ChangePasswordModalProps) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<PasswordErrors>({})
  const [isSaving, setIsSaving] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const clearError = (field: keyof PasswordErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      currentPassword: currentPassword ? '' : 'Current password is required.',
      newPassword:
        validatePassword(newPassword) ||
        (newPassword === currentPassword ? 'New password must be different from your current password.' : ''),
      confirmPassword: validateConfirmation(confirmPassword, newPassword),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setIsSaving(true)
    setSubmitError(null)
    try {
      await onSave({ currentPassword, newPassword, confirmPassword })
      onSaved()
    } catch (error) {
      if (error instanceof AdminChangePasswordValidationError) {
        const { old_password: oldPasswordError, new_password: newPasswordError, confirm_password: confirmPasswordError } = error.fieldErrors
        setErrors({
          currentPassword: oldPasswordError,
          newPassword: newPasswordError,
          confirmPassword: confirmPasswordError,
        })
        return
      }
      setSubmitError(error instanceof Error ? error.message : 'Could not change your password.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <AdminModal
      title="Change Password"
      description="Choose a secure password for your admin account."
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose} disabled={isSaving}>
            Cancel
          </button>
          <button type="submit" form="change-admin-password-form" className="admin-button admin-button--primary" disabled={isSaving}>
            {isSaving ? 'Updating…' : 'Update Password'}
          </button>
        </>
      }
    >
      <form id="change-admin-password-form" className="change-password-form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <p className="profile-edit-form__error" role="alert">
            {submitError}
          </p>
        )}
        <PasswordField
          label="Current Password"
          name="current-admin-password"
          value={currentPassword}
          onChange={(event) => {
            setCurrentPassword(event.target.value)
            clearError('currentPassword')
          }}
          autoComplete="current-password"
          error={errors.currentPassword}
        />
        <PasswordField
          label="New Password"
          name="new-admin-password"
          value={newPassword}
          onChange={(event) => {
            setNewPassword(event.target.value)
            clearError('newPassword')
          }}
          autoComplete="new-password"
          hint="Use at least 8 characters."
          error={errors.newPassword}
        />
        <PasswordField
          label="Confirm New Password"
          name="confirm-admin-password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            clearError('confirmPassword')
          }}
          autoComplete="new-password"
          error={errors.confirmPassword}
        />
      </form>
    </AdminModal>
  )
}
