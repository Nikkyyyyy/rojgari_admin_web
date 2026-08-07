import axiosClient from '../api/axiosClient'
import type {
  VerificationDecisionKind,
  VerificationDocument,
  VerificationFilters,
  VerificationHistoryAction,
  VerificationHistoryEntry,
  VerificationStatus,
  WorkerVerificationApplication,
} from '../types/verification'

export class VerificationServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django worker-verification contract.`)
    this.name = 'VerificationServiceNotImplementedError'
  }
}

export interface VerificationListParameters {
  search?: string
  status?: VerificationStatus
  filters?: VerificationFilters
  page?: number
}

export interface VerificationDecisionInput {
  applicationId: string
  decision: VerificationDecisionKind
  note?: string
}

function resolveMediaUrl(path: string | null | undefined): string {
  if (!path) return '/assets/images/technician_avatar.png'
  return `${import.meta.env.VITE_MEDIA_BASE_URL}${path}`
}

function computeInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function formatSubmittedOn(isoString: string) {
  const date = new Date(isoString)
  return {
    submittedDate: date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    submittedDateTime: date.toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    submittedTimestamp: date.getTime(),
  }
}

function filenameFromPath(path: string, fallback: string): string {
  return path.split('/').pop() || fallback
}

interface AllWorkersApiItem {
  id: number
  full_name: string
  phone_number: string
  email: string
  profile_photo: string | null
  skills: string[]
  verification_status: VerificationStatus
  submitted_on: string
}

function mapWorkerListItem(worker: {
  id: number
  full_name: string
  phone_number: string
  email: string
  profile_photo: string | null
  skills: string[]
  status: VerificationStatus
  dateIso: string
}): WorkerVerificationApplication {
  const { submittedDate, submittedDateTime, submittedTimestamp } = formatSubmittedOn(
    worker.dateIso,
  )

  return {
    id: String(worker.id),
    name: worker.full_name,
    initials: computeInitials(worker.full_name),
    avatarTone: (worker.id % 6) + 1,
    avatarUrl: resolveMediaUrl(worker.profile_photo),
    primarySkill: worker.skills[0] ?? '',
    submittedDate,
    submittedDateTime,
    submittedTimestamp,
    status: worker.status,
    resubmissionRequested: false,
    phone: worker.phone_number,
    email: worker.email,
    address: '',
    experience: '',
    dateOfBirth: '',
    skills: worker.skills,
    about: '',
    documentCompleteness: 'complete',
    documents: [],
    history: [],
  }
}

// Uses GET /api/admin/workers/ (all_workers), which returns every worker
// regardless of status in one call - covers Pending, Verified, Rejected and
// All tabs. Tab filtering happens client-side in the page, same as before.
export async function getVerificationApplications(
  _parameters: VerificationListParameters,
): Promise<WorkerVerificationApplication[]> {
  void _parameters
  const response = await axiosClient.get<AllWorkersApiItem[]>('workers/')

  return response.data.map((worker) =>
    mapWorkerListItem({
      id: worker.id,
      full_name: worker.full_name,
      phone_number: worker.phone_number,
      email: worker.email,
      profile_photo: worker.profile_photo,
      skills: worker.skills,
      status: worker.verification_status,
      dateIso: worker.submitted_on,
    }),
  )
}

interface WorkerVerificationHistoryApiItem {
  action: VerificationHistoryAction
  admin_name: string | null
  note: string
  created_at: string
}

interface WorkerDetailApiResponse {
  id: number
  full_name: string
  phone_number: string
  email: string
  verification_status: VerificationStatus
  years_of_experience: number | null
  about_me: string | null
  service_areas: string | null
  permanent_address: string | null
  skills: string[]
  profile_photo: string | null
  citizenship_front: string | null
  citizenship_back: string | null
  experience_document: string | null
  submitted_on: string
  verification_history: WorkerVerificationHistoryApiItem[]
}

function mapHistory(items: WorkerVerificationHistoryApiItem[]): VerificationHistoryEntry[] {
  return items.map((item, index) => ({
    id: `history-${index}-${item.created_at}`,
    action: item.action,
    note: item.note || undefined,
    actedBy: item.admin_name ?? 'Admin',
    timeLabel: new Date(item.created_at).toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
  }))
}

function buildDocuments(worker: WorkerDetailApiResponse): VerificationDocument[] {
  const documents: VerificationDocument[] = []

  if (worker.citizenship_front) {
    documents.push({
      id: 'citizenship-front',
      title: 'Citizenship Front',
      filename: filenameFromPath(worker.citizenship_front, 'citizenship_front.jpg'),
      type: 'image',
      previewVariant: 'citizenship-front',
      url: resolveMediaUrl(worker.citizenship_front),
    })
  }

  if (worker.citizenship_back) {
    documents.push({
      id: 'citizenship-back',
      title: 'Citizenship Back',
      filename: filenameFromPath(worker.citizenship_back, 'citizenship_back.jpg'),
      type: 'image',
      previewVariant: 'citizenship-back',
      url: resolveMediaUrl(worker.citizenship_back),
    })
  }

  if (worker.experience_document) {
    documents.push({
      id: 'experience-certificate',
      title: 'Experience Certificate',
      filename: filenameFromPath(worker.experience_document, 'experience_document.pdf'),
      type: 'pdf',
      previewVariant: 'experience-certificate',
      url: resolveMediaUrl(worker.experience_document),
    })
  }

  return documents
}

export async function getVerificationApplicationDetails(
  applicationId: string,
): Promise<WorkerVerificationApplication> {
  const response = await axiosClient.get<WorkerDetailApiResponse>(`workers/${applicationId}/`)
  const worker = response.data
  const { submittedDate, submittedDateTime, submittedTimestamp } = formatSubmittedOn(
    worker.submitted_on,
  )

  return {
    id: String(worker.id),
    name: worker.full_name,
    initials: computeInitials(worker.full_name),
    avatarTone: (worker.id % 6) + 1,
    avatarUrl: resolveMediaUrl(worker.profile_photo),
    primarySkill: worker.skills[0] ?? '',
    submittedDate,
    submittedDateTime,
    submittedTimestamp,
    status: worker.verification_status,
    // Real derivation now that history exists: true only if the most
    // recent admin action was a resubmission request (history is ordered
    // newest-first by the backend).
    resubmissionRequested: worker.verification_history[0]?.action === 'resubmission_requested',
    phone: worker.phone_number,
    email: worker.email,
    address: worker.permanent_address ?? '',
    experience:
      worker.years_of_experience != null ? `${worker.years_of_experience}+ years` : '',
    dateOfBirth: '',
    skills: worker.skills,
    about: worker.about_me ?? '',
    documentCompleteness: worker.experience_document ? 'complete' : 'missing_optional',
    documents: buildDocuments(worker),
    history: mapHistory(worker.verification_history),
  }
}

export async function getVerificationDocumentAccess(
  _applicationId: string,
  _documentId: string,
): Promise<VerificationDocument> {
  void _applicationId
  void _documentId
  throw new VerificationServiceNotImplementedError('Protected verification document access')
}

// BACKEND INTEGRATION TODO:
// POST /api/admin/workers/{id}/approve/ currently has no return statement
// on its success path in the Django view, so a successful approval
// crashes with a 500 instead of responding. This call is wired correctly
// against the intended contract (mirrors reject) and will work as soon as
// that's fixed - until then, every call will throw, even for a worker
// that's legitimately approvable.
export async function approveVerificationApplication(
  input: VerificationDecisionInput,
): Promise<{ message: string }> {
  const response = await axiosClient.post<{ message: string }>(
    `workers/${input.applicationId}/approve/`,
    { note: input.note ?? '' },
  )
  return response.data
}

// The backend only returns a confirmation message, not the updated worker
// record, so callers must update their own local status after a
// successful call rather than expect a fresh WorkerVerificationApplication.
export async function rejectVerificationApplication(
  input: VerificationDecisionInput,
): Promise<{ message: string }> {
  const response = await axiosClient.post<{ message: string }>(
    `workers/${input.applicationId}/reject/`,
    { note: input.note ?? '' },
  )
  return response.data
}

// The backend only returns a confirmation message, not the updated worker
// record, so callers must update their own local status after a
// successful call. On success the worker is moved back to "pending" with a
// resubmission_requested history entry.
export async function requestVerificationResubmission(
  input: VerificationDecisionInput,
): Promise<{ message: string }> {
  const response = await axiosClient.post<{ message: string }>(
    `workers/${input.applicationId}/request-resubmission/`,
    { note: input.note ?? '' },
  )
  return response.data
}

export async function getVerificationHistory(
  _applicationId: string,
): Promise<VerificationHistoryEntry[]> {
  void _applicationId
  throw new VerificationServiceNotImplementedError('Verification history')
}
