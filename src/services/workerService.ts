import axiosClient from '../api/axiosClient'
import { extractErrorMessage } from '../api/extractErrorMessage'
import { normalizeFlutterIconName } from '../constants/categoryIconOptions'
import type {
  PaginatedWorkers,
  WorkerAccountStatus,
  WorkerListFilters,
  WorkerListItem,
  WorkerSkill,
  WorkerSummary,
} from '../types/worker'

// BACKEND INTEGRATION TODO:
// Replace frontend mock data with the approved Django worker API.
//
// Keep inside this service:
// - search and filtering parameters
// - sorting
// - pagination
// - request construction
// - response mapping
// - backend validation error mapping
//
// React components should receive prepared frontend view models.
// Components must not:
// - construct backend URLs
// - read raw tokens
// - determine authorization independently
// - expose private document URLs
//
// The backend must remain authoritative for:
// - worker identity
// - verification
// - availability
// - account state
// - job counts
// - ratings
// - permissions

function notImplemented(operation: string): never {
  throw new Error(`${operation} is not implemented. Backend integration is pending.`)
}

function computeInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function formatRegisteredOn(isoString: string) {
  const date = new Date(isoString)
  return {
    registeredOn: date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    registeredTimestamp: date.getTime(),
  }
}

function toWorkerSkill(name: string): WorkerSkill {
  return { name, iconKey: normalizeFlutterIconName(name) }
}

// Raw shape returned by GET /api/admin/workers/ (all_workers).
interface AllWorkersApiItem {
  id: number
  full_name: string
  phone_number: string
  email: string
  profile_photo: string | null
  skills: string[]
  primary_skill: string
  years_of_experience: number
  verification_status: WorkerListItem['verificationStatus']
  submitted_on: string
  jobs_completed: number
  // Decimal field serialized as a string by DRF (e.g. "4.50").
  average_rating: string
  total_reviews: number
}

function toAverageRating(raw: string): number | null {
  const value = Number(raw)
  return Number.isFinite(value) ? value : null
}

// This endpoint does not (yet) return availability — the backend team is
// adding it — nor account state, address/about, service areas, or documents.
// Those stay defaulted below (never fabricated) until they're available.
function mapWorkerListItem(worker: AllWorkersApiItem): WorkerListItem {
  const { registeredOn, registeredTimestamp } = formatRegisteredOn(worker.submitted_on)

  return {
    id: String(worker.id),
    name: worker.full_name,
    initials: computeInitials(worker.full_name),
    avatarTone: (worker.id % 6) + 1,
    phone: worker.phone_number,
    email: worker.email,
    address: '',
    primarySkill: toWorkerSkill(worker.primary_skill),
    skills: worker.skills.map(toWorkerSkill),
    yearsOfExperience: worker.years_of_experience,
    verificationStatus: worker.verification_status,
    // Not returned by this endpoint yet — placeholder until the backend adds it.
    availabilityStatus: 'offline',
    accountStatus: 'active',
    completedJobs: worker.jobs_completed,
    averageRating: toAverageRating(worker.average_rating),
    totalReviews: worker.total_reviews,
    registeredOn,
    registeredTimestamp,
    about: '',
    serviceAreas: [],
    documents: [],
  }
}

/**
 * GET /api/admin/workers/ — every registered worker, unpaginated. Populates
 * the Workers tab's registered-worker list; filtering, sorting and pagination
 * stay client-side in WorkersPage, same as the verification page's "All" tab.
 */
export async function getAllWorkers(): Promise<WorkerListItem[]> {
  try {
    const response = await axiosClient.get<AllWorkersApiItem[]>('workers/')
    return response.data.map(mapWorkerListItem)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load workers.'), { cause: error })
  }
}

export async function getWorkers(
  _filters: WorkerListFilters,
  _page: number,
  _pageSize: number,
): Promise<PaginatedWorkers> {
  void _filters
  void _page
  void _pageSize
  return notImplemented('Worker listing')
}

interface WorkerVerificationHistoryApiItem {
  action: 'approved' | 'rejected' | 'resubmission_requested'
  admin_name: string | null
  note: string
  created_at: string
}

// Raw shape returned by GET /api/admin/workers/{id}/ (worker_details).
interface WorkerDetailApiItem {
  id: number
  full_name: string
  phone_number: string
  email: string
  verification_status: WorkerListItem['verificationStatus']
  is_online: boolean
  years_of_experience: number
  about_me: string
  service_areas: string
  permanent_address: string
  jobs_completed: number
  average_rating: string
  total_reviews: number
  skills: string[]
  primary_skill: string
  profile_photo: string | null
  citizenship_front: string | null
  citizenship_back: string | null
  experience_document: string | null
  submitted_on: string
  verification_history: WorkerVerificationHistoryApiItem[]
}

function mapWorkerDetail(worker: WorkerDetailApiItem): WorkerListItem {
  const { registeredOn, registeredTimestamp } = formatRegisteredOn(worker.submitted_on)

  return {
    id: String(worker.id),
    name: worker.full_name,
    initials: computeInitials(worker.full_name),
    avatarTone: (worker.id % 6) + 1,
    phone: worker.phone_number,
    email: worker.email,
    address: worker.permanent_address,
    primarySkill: toWorkerSkill(worker.primary_skill),
    skills: worker.skills.map(toWorkerSkill),
    yearsOfExperience: worker.years_of_experience,
    verificationStatus: worker.verification_status,
    availabilityStatus: worker.is_online ? 'online' : 'offline',
    // Not returned by this endpoint — no account-state data source here.
    accountStatus: 'active',
    completedJobs: worker.jobs_completed,
    averageRating: toAverageRating(worker.average_rating),
    totalReviews: worker.total_reviews,
    registeredOn,
    registeredTimestamp,
    about: worker.about_me,
    serviceAreas: worker.service_areas
      .split(',')
      .map((area) => area.trim())
      .filter(Boolean),
    // Most recent admin action's note, if any (verification_history is
    // newest-first per the backend).
    verificationNote: worker.verification_history[0]?.note || undefined,
    documents: [
      {
        id: 'front',
        label: 'Citizenship Front',
        kind: 'citizenship_front',
        available: Boolean(worker.citizenship_front),
      },
      {
        id: 'back',
        label: 'Citizenship Back',
        kind: 'citizenship_back',
        available: Boolean(worker.citizenship_back),
      },
      {
        id: 'experience',
        label: 'Experience Certificate',
        kind: 'experience_certificate',
        available: Boolean(worker.experience_document),
        optional: true,
      },
    ],
  }
}

/**
 * GET /api/admin/workers/{id}/ — full detail for the worker-detail drawer,
 * opened from the registered-workers list. Populates the fields the list
 * endpoint doesn't provide (about, service areas, address, documents,
 * genuine online status, and the latest admin note).
 */
export async function getWorkerDetails(workerId: string): Promise<WorkerListItem> {
  try {
    const response = await axiosClient.get<WorkerDetailApiItem>(`workers/${workerId}/`)
    return mapWorkerDetail(response.data)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load worker details.'), { cause: error })
  }
}

export async function updateWorkerAccountStatus(
  _workerId: string,
  _status: WorkerAccountStatus,
): Promise<WorkerListItem> {
  void _workerId
  void _status
  return notImplemented('Worker account-state update')
}

export async function getWorkerVerificationSummary(_workerId: string): Promise<WorkerListItem> {
  void _workerId
  return notImplemented('Worker verification summary')
}

// Raw shape returned by GET /api/admin/workers/statistics/.
interface WorkerStatisticsApiResponse {
  all: number
  pending: number
  verified: number
  rejected: number
  available_now: number
}

/**
 * GET /api/admin/workers/statistics/ — worker counts for the summary cards at
 * the top of the Workers tab. Maps the raw counts into the same DashboardStat
 * shape the (now-removed) mock summary used, so WorkerSummaryGrid needs no
 * changes.
 */
export async function getWorkerStatistics(): Promise<WorkerSummary> {
  let data: WorkerStatisticsApiResponse
  try {
    const response = await axiosClient.get<WorkerStatisticsApiResponse>('workers/statistics/')
    data = response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load worker statistics.'), { cause: error })
  }

  return [
    {
      id: 'total-workers',
      title: 'Total Workers',
      value: String(data.all),
      iconKey: 'workers',
      tone: 'purple',
      details: [{ label: 'All registered workers', tone: 'purple' }],
    },
    {
      id: 'verified-workers',
      title: 'Verified',
      value: String(data.verified),
      iconKey: 'verified_workers',
      tone: 'green',
      details: [{ label: 'Approved workers', tone: 'green' }],
    },
    {
      id: 'pending-workers',
      title: 'Pending Verification',
      value: String(data.pending),
      iconKey: 'pending_workers',
      tone: 'orange',
      details: [{ label: 'Awaiting review', tone: 'orange' }],
    },
    {
      id: 'online-workers',
      title: 'Available Now',
      value: String(data.available_now),
      iconKey: 'available_workers',
      tone: 'blue',
      details: [{ label: 'Currently online', tone: 'blue' }],
    },
  ]
}

// BACKEND INTEGRATION TODO:
// Replace frontend filtering with backend-supported worker queries.
//
// Future request parameters may include:
// - search text
// - skill/category
// - verification status
// - availability status
// - sorting
// - page
// - page size
//
// Keep request construction and response mapping inside workerService.
// Do not construct query URLs inside React components.

// BACKEND INTEGRATION TODO:
// Replace in-memory worker pagination with backend pagination.
//
// Expected backend response information:
// - results
// - current page
// - page size
// - total workers
// - total pages
// - next/previous availability

// BACKEND INTEGRATION TODO:
// Submit worker account-state changes through workerService.
//
// The backend must:
// 1. Validate the authenticated admin and permission.
// 2. Confirm the worker exists.
// 3. Validate the requested transition.
// 4. Update account state transactionally.
// 5. Record an admin audit event.
// 6. Return the updated worker representation.
// 7. Notify the worker if required.
//
// Frontend state must never be treated as authoritative.
