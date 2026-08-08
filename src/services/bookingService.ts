import axiosClient from '../api/axiosClient'
import { extractErrorMessage } from '../api/extractErrorMessage'
import { getCategories } from './categoryService'
import type {
  BookingDetail,
  BookingFiltersState,
  BookingListItem,
  BookingMedia,
  BookingPaginationState,
  BookingStats,
  BookingStatus,
  BookingTimelineStep,
} from '../types/booking'
import type { CategoryIconKey } from '../types/dashboard'

const BOOKINGS_PATH = 'bookings/'
const bookingPath = (id: string) => `bookings/${id}/`

// Categories change rarely, so this module-level cache avoids re-fetching
// them on every list/detail call - same pattern as the dashboard summary cache.
let cachedCategoryLookup: Map<string, CategoryIconKey> | null = null

async function getCategoryLookup(): Promise<Map<string, CategoryIconKey>> {
  if (cachedCategoryLookup) return cachedCategoryLookup
  const categories = await getCategories()
  cachedCategoryLookup = new Map(categories.map((category) => [category.name, category.iconName]))
  return cachedCategoryLookup
}

function computeInitials(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function formatBookingDate(isoString: string) {
  const date = new Date(isoString)
  return {
    bookingDateLabel: date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
    scheduledTime: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    createdAtTimestamp: date.getTime(),
  }
}

function toPerson(name: string | null, phone: string | null) {
  if (!name) return null
  return { name, initials: computeInitials(name), phone: phone ?? '' }
}

interface BookingListApiItem {
  id: number
  customer_name: string
  customer_phone: string
  worker_name: string | null
  worker_phone: string | null
  category_name: string
  status: BookingStatus
  created_at: string
}

interface BookingsListApiResponse {
  stats: {
    total: number
    completed: number
    completed_pct: number
    ongoing: number
    ongoing_pct: number
    cancelled: number
    cancelled_pct: number
  }
  results: BookingListApiItem[]
  pagination: {
    current_page: number
    total_pages: number
    total_results: number
    page_size: number
  }
}

function mapBookingListItem(item: BookingListApiItem, categoryLookup: Map<string, CategoryIconKey>): BookingListItem {
  const { bookingDateLabel, scheduledTime, createdAtTimestamp } = formatBookingDate(item.created_at)
  const customer = toPerson(item.customer_name, item.customer_phone)
  if (!customer) throw new Error('Booking is missing a customer.')

  return {
    id: String(item.id),
    customer,
    worker: toPerson(item.worker_name, item.worker_phone),
    category: { name: item.category_name, iconKey: categoryLookup.get(item.category_name) ?? item.category_name },
    status: item.status,
    bookingDateLabel,
    scheduledTime,
    createdAtTimestamp,
  }
}

export interface BookingsListResult {
  bookings: BookingListItem[]
  stats: BookingStats
  pagination: BookingPaginationState
}

function buildListParams(filters: BookingFiltersState, page: number, pageSize: number) {
  const params: Record<string, string | number> = { page, page_size: pageSize }
  if (filters.search.trim()) params.search = filters.search.trim()
  if (filters.status !== 'all') params.status = filters.status
  if (filters.categoryId !== 'all') params.category = Number(filters.categoryId)
  if (filters.dateFrom) params.date_from = filters.dateFrom
  if (filters.dateTo) params.date_to = filters.dateTo
  return params
}

/**
 * GET /api/admin/bookings/ - server-paginated and server-filtered. `stats`
 * in the response reflects all bookings platform-wide (not just this page),
 * so it's returned separately for the summary cards regardless of filters.
 */
export async function getBookings(
  filters: BookingFiltersState,
  page: number,
  pageSize: number,
): Promise<BookingsListResult> {
  try {
    const [response, categoryLookup] = await Promise.all([
      axiosClient.get<BookingsListApiResponse>(BOOKINGS_PATH, { params: buildListParams(filters, page, pageSize) }),
      getCategoryLookup(),
    ])
    const { stats, results, pagination } = response.data

    return {
      bookings: results.map((item) => mapBookingListItem(item, categoryLookup)),
      stats: {
        total: stats.total,
        completed: stats.completed,
        completedPct: stats.completed_pct,
        ongoing: stats.ongoing,
        ongoingPct: stats.ongoing_pct,
        cancelled: stats.cancelled,
        cancelledPct: stats.cancelled_pct,
      },
      pagination: {
        currentPage: pagination.current_page,
        totalPages: pagination.total_pages,
        totalResults: pagination.total_results,
        pageSize: pagination.page_size,
      },
    }
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load bookings.'), { cause: error })
  }
}

interface BookingDetailApiItem {
  id: number
  category_name: string
  status: BookingStatus
  description: string
  address_text: string
  created_at: string
  customer_name: string
  customer_phone: string
  customer_email: string
  worker_name: string | null
  worker_phone: string | null
  worker_email: string | null
  media: { url: string; type: string }[]
  timeline: { status: BookingStatus; changed_at: string }[]
}

const timelineLabels: Record<BookingStatus, string> = {
  active: 'Booking Created',
  assigned: 'Worker Assigned',
  working: 'Work Started',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

function mapTimelineStep(step: { status: BookingStatus; changed_at: string }): BookingTimelineStep {
  return {
    status: step.status,
    label: timelineLabels[step.status],
    occurredAt: new Date(step.changed_at).toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
  }
}

function mapBookingMedia(media: { url: string; type: string }[]): BookingMedia[] {
  return media.map((item, index) => ({
    id: `media-${index}`,
    src: item.url,
    alt: `Booking attachment ${index + 1}`,
    label: item.type === 'image' ? `Photo ${index + 1}` : `Attachment ${index + 1}`,
  }))
}

/**
 * GET /api/admin/bookings/<id>/ - no live updates; re-call this while the
 * drawer is open to refresh (see BookingDetailDrawer's onRetry).
 */
export async function getBookingDetail(bookingId: string): Promise<BookingDetail> {
  try {
    const [response, categoryLookup] = await Promise.all([
      axiosClient.get<BookingDetailApiItem>(bookingPath(bookingId)),
      getCategoryLookup(),
    ])
    const item = response.data
    const { bookingDateLabel, scheduledTime, createdAtTimestamp } = formatBookingDate(item.created_at)
    const customer = toPerson(item.customer_name, item.customer_phone)
    if (!customer) throw new Error('Booking is missing a customer.')

    return {
      id: String(item.id),
      customer,
      worker: toPerson(item.worker_name, item.worker_phone),
      category: { name: item.category_name, iconKey: categoryLookup.get(item.category_name) ?? item.category_name },
      status: item.status,
      bookingDateLabel,
      scheduledTime,
      createdAtTimestamp,
      customerEmail: item.customer_email,
      workerEmail: item.worker_email,
      serviceDescription: item.description,
      location: item.address_text,
      media: mapBookingMedia(item.media),
      timeline: item.timeline.map(mapTimelineStep),
    }
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load booking details.'), { cause: error })
  }
}
