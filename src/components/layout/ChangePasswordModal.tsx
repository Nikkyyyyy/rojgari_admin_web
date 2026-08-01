import { useState } from 'react'
import type { FormEvent } from 'react'
import { PasswordField } from '../auth/PasswordField'
import { validateConfirmation, validatePassword } from '../../utils/authValidation'
import { AdminModal } from './AdminModal'

interface ChangePasswordModalProps {
  onClose: () => void
  onSave: (currentPassword: string, newPassword: string) => boolean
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

  const clearError = (field: keyof PasswordErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      currentPassword: currentPassword ? '' : 'Current password is required.',
      newPassword: validatePassword(newPassword),
      confirmPassword: validateConfirmation(confirmPassword, newPassword),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    if (!onSave(currentPassword, newPassword)) {
      setErrors((current) => ({ ...current, currentPassword: 'Current password is incorrect.' }))
      return
    }

    // BACKEND INTEGRATION TODO:
    // Submit current and new passwords through the approved protected password
    // endpoint. The frontend demo updates only its current in-memory password.
    onSaved()
  }

  return (
    <AdminModal
      title="Change Password"
      description="Choose a secure password for your admin account."
      onClose={onClose}
      footer={
        <>
          <button type="button" className="admin-button admin-button--secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="change-admin-password-form" className="admin-button admin-button--primary">
            Update Password
          </button>
        </>
      }
    >
      <form id="change-admin-password-form" className="change-password-form" onSubmit={handleSubmit} noValidate>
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
        <p className="change-password-form__note">
          Demo only: the new password works until the page is refreshed.
        </p>
      </form>
    </AdminModal>
  )
}
