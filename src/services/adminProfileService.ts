import axiosClient from '../api/axiosClient'
import { extractErrorMessage } from '../api/extractErrorMessage'
import type { AdminProfile } from '../types/admin'

// Raw shape from the admin profile endpoints (mirrors AdminProfileSerializer /
// AdminAuthService.get_profile). Paths are relative to the axios baseURL, which
// already resolves to the admin API root (".../api/admin/").
interface AdminProfileApi {
  id: number
  full_name: string
  phone_number: string
  email: string | null
  profile_photo: string | null
}

function computeInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

// GET /profile/ returns a RELATIVE media path (e.g. "/media/admin/profile/x.jpg");
// prefix it with the backend origin so the browser doesn't resolve it against
// the admin-web origin (which 404s). Already-absolute URLs (e.g. from the photo
// upload response) are passed through unchanged.
function resolveMediaUrl(path: string | null | undefined): string | null {
  if (!path) return null
  if (/^https?:\/\//i.test(path)) return path
  return `${import.meta.env.VITE_MEDIA_BASE_URL}${path}`
}

function mapFromApi(api: AdminProfileApi, notificationCount = 0): AdminProfile {
  return {
    id: String(api.id),
    name: api.full_name,
    email: api.email ?? '',
    phoneNumber: api.phone_number,
    initials: computeInitials(api.full_name),
    avatarUrl: resolveMediaUrl(api.profile_photo),
    notificationCount,
  }
}

/** GET /api/admin/profile/ — the authenticated admin's profile. */
export async function loadAdminProfile(): Promise<AdminProfile> {
  try {
    const response = await axiosClient.get<AdminProfileApi>('profile/')
    return mapFromApi(response.data)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load your profile.'), { cause: error })
  }
}

/**
 * PATCH /api/admin/profile/ — updates the editable fields (full name, phone).
 * Email is read-only server-side, so it isn't sent. The response wraps the
 * updated profile as `{ message, profile }`.
 */
export async function updateAdminProfile(input: {
  fullName: string
  phoneNumber: string
}): Promise<AdminProfile> {
  try {
    const response = await axiosClient.patch<{ message: string; profile: AdminProfileApi }>('profile/', {
      full_name: input.fullName,
      phone_number: input.phoneNumber,
    })
    return mapFromApi(response.data.profile)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to update your profile.'), { cause: error })
  }
}

/**
 * PATCH /api/admin/profile/photo/ — multipart upload of a new avatar. Returns
 * the new absolute photo URL from the response (axios sets the multipart
 * Content-Type automatically for FormData).
 */
export async function updateAdminProfilePhoto(file: File): Promise<string> {
  try {
    const form = new FormData()
    form.append('profile_photo', file)
    const response = await axiosClient.patch<{ message: string; profile_photo: string }>(
      'profile/photo/',
      form,
    )
    return response.data.profile_photo
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to update your profile photo.'), { cause: error })
  }
}
