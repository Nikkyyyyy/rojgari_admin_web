import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { MdCameraAlt, MdMailOutline, MdPersonOutline, MdPhone } from 'react-icons/md'
import { FormField } from '../auth/FormField'
import type { AdminProfile, AdminProfileUpdateInput } from '../../types/admin'
import { validateFullName, validateNepalMobile } from '../../utils/authValidation'
import { AdminAvatar } from './AdminAvatar'
import { AdminModal } from './AdminModal'
import { ProfileImageModal } from './ProfileImageModal'

interface ProfileEditModalProps {
  admin: AdminProfile
  onClose: () => void
  onSave: (input: AdminProfileUpdateInput) => void | Promise<void>
}

interface ProfileErrors {
  name?: string
  phoneNumber?: string
  photo?: string
}

const maximumPhotoSize = 5 * 1024 * 1024
const supportedPhotoTypes = ['image/jpeg', 'image/png', 'image/webp']

export function ProfileEditModal({ admin, onClose, onSave }: ProfileEditModalProps) {
  const [name, setName] = useState(admin.name)
  const [phoneNumber, setPhoneNumber] = useState(admin.phoneNumber)
  const [avatarUrl, setAvatarUrl] = useState(admin.avatarUrl)
  // The newly selected avatar file (if any), uploaded on save via the photo
  // endpoint; the data-URL avatarUrl above is only for the live preview.
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [photoViewerOpen, setPhotoViewerOpen] = useState(false)
  const [removeConfirmationOpen, setRemoveConfirmationOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const photoInputRef = useRef<HTMLInputElement>(null)

  const previewAdmin = { ...admin, name, avatarUrl }

  const clearError = (field: keyof ProfileErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!supportedPhotoTypes.includes(file.type)) {
      setErrors((current) => ({ ...current, photo: 'Choose a JPG, PNG, or WebP image.' }))
      return
    }
    if (file.size > maximumPhotoSize) {
      setErrors((current) => ({ ...current, photo: 'Profile photo must be 5 MB or smaller.' }))
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setAvatarUrl(typeof reader.result === 'string' ? reader.result : null)
      setPhotoFile(file)
      clearError('photo')
    }
    reader.onerror = () => {
      setErrors((current) => ({ ...current, photo: 'The selected photo could not be read.' }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedPhone = phoneNumber.trim()
    const nextErrors = {
      name: validateFullName(name),
      phoneNumber: validateNepalMobile(normalizedPhone),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setIsSaving(true)
    setSubmitError(null)
    try {
      await onSave({
        name: name.trim(),
        email: admin.email,
        phoneNumber: normalizedPhone,
        avatarUrl,
        photoFile,
      })
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not save your changes.')
    } finally {
      setIsSaving(false)
    }
  }

  if (photoViewerOpen && avatarUrl) {
    return <ProfileImageModal admin={previewAdmin} onClose={() => setPhotoViewerOpen(false)} />
  }

  if (removeConfirmationOpen) {
    return (
      <AdminModal
        title="Remove Profile Photo?"
        description="The photo will be removed from this demo profile after you save your changes."
        onClose={() => setRemoveConfirmationOpen(false)}
        size="small"
        footer={
          <>
            <button
              type="button"
              className="admin-button admin-button--secondary"
              onClick={() => setRemoveConfirmationOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="admin-button admin-button--danger"
              onClick={() => {
                setAvatarUrl(null)
                setPhotoFile(null)
                setRemoveConfirmationOpen(false)
              }}
            >
              Remove Photo
            </button>
          </>
        }
      />
    )
  }

  return (
    <AdminModal
      title="Edit Admin Profile"
      description="Update the details shown across the administration portal."
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            className="admin-button admin-button--secondary"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="admin-profile-form"
            className="admin-button admin-button--primary"
            disabled={isSaving}
          >
            {isSaving ? 'Saving…' : 'Save Changes'}
          </button>
        </>
      }
    >
      <form id="admin-profile-form" className="profile-edit-form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <p className="profile-edit-form__error" role="alert">
            {submitError}
          </p>
        )}
        <div className="profile-photo-editor">
          <button
            type="button"
            className="profile-photo-editor__preview"
            onClick={() => {
              if (avatarUrl) setPhotoViewerOpen(true)
              else photoInputRef.current?.click()
            }}
            aria-label={avatarUrl ? 'View full profile photo' : 'Add profile photo'}
          >
            <AdminAvatar admin={previewAdmin} size="large" />
          </button>
          <div>
            <strong>Profile Photo</strong>
            <span>JPG, PNG or WebP. Maximum 5 MB. Select the photo to view it.</span>
            <div className="profile-photo-editor__actions">
              <button type="button" onClick={() => photoInputRef.current?.click()}>
                <MdCameraAlt aria-hidden="true" />
                {avatarUrl ? 'Change photo' : 'Add photo'}
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  className="text-action-danger"
                  onClick={() => setRemoveConfirmationOpen(true)}
                >
                  Remove
                </button>
              )}
            </div>
            <input
              ref={photoInputRef}
              className="visually-hidden"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              aria-label="Choose profile photo"
            />
            {errors.photo && <small className="profile-photo-editor__error">{errors.photo}</small>}
          </div>
        </div>

        <div className="profile-edit-form__fields">
          <FormField
            label="Full Name"
            name="profile-full-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              clearError('name')
            }}
            autoComplete="name"
            icon={<MdPersonOutline aria-hidden="true" />}
            error={errors.name}
          />
          <FormField
            label="Email Address"
            name="profile-email"
            type="email"
            value={admin.email}
            readOnly
            autoComplete="email"
            icon={<MdMailOutline aria-hidden="true" />}
            hint="Email is fixed after account creation."
            className="form-field--readonly"
          />
          <FormField
            label="Phone Number"
            name="profile-phone-number"
            type="tel"
            value={phoneNumber}
            onChange={(event) => {
              setPhoneNumber(event.target.value)
              clearError('phoneNumber')
            }}
            onBlur={() => setPhoneNumber((current) => current.trim())}
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel-national"
            icon={<MdPhone aria-hidden="true" />}
            prefix="+977"
            error={errors.phoneNumber}
          />
        </div>
      </form>
    </AdminModal>
  )
}
