import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FormMessage } from '../../components/auth/FormMessage'
import { BookingDetailDrawer } from '../../components/bookings/BookingDetailDrawer'
import { BookingFilters } from '../../components/bookings/BookingFilters'
import { BookingMediaLightbox } from '../../components/bookings/BookingMediaLightbox'
import { BookingPagination } from '../../components/bookings/BookingPagination'
import { BookingSummaryGrid } from '../../components/bookings/BookingSummaryGrid'
import { BookingsTable } from '../../components/bookings/BookingsTable'
import { AdminDataStatePanel } from '../../components/layout/AdminDataStatePanel'
import type { AdminDataState } from '../../components/layout/AdminDataStatePanel'
import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { getBookingDetail, getBookings } from '../../services/bookingService'
import { getCategories } from '../../services/categoryService'
import type { FormMessageState } from '../../types/auth'
import type {
  BookingDetail,
  BookingFiltersState,
  BookingListItem,
  BookingMedia,
  BookingPaginationState,
  BookingStats,
} from '../../types/booking'
import type { ServiceCategory } from '../../types/category'
import type { DashboardStat } from '../../types/dashboard'

const PAGE_SIZE = 7

const defaultBookingFilters: BookingFiltersState = {
  search: '',
  status: 'all',
  categoryId: 'all',
  dateFrom: '',
  dateTo: '',
}

function toStatCards(stats: BookingStats): DashboardStat[] {
  return [
    { id: 'booking-total', title: 'Total Bookings', value: String(stats.total), iconKey: 'total_bookings', tone: 'purple', details: [{ label: 'All time', tone: 'purple' }] },
    { id: 'booking-completed', title: 'Completed', value: String(stats.completed), iconKey: 'booking_completed', tone: 'green', details: [{ label: `${stats.completedPct}%`, tone: 'green' }] },
    { id: 'booking-ongoing', title: 'Ongoing', value: String(stats.ongoing), iconKey: 'booking_ongoing', tone: 'blue', details: [{ label: `${stats.ongoingPct}%`, tone: 'blue' }] },
    { id: 'booking-cancelled', title: 'Cancelled', value: String(stats.cancelled), iconKey: 'booking_cancelled', tone: 'orange', details: [{ label: `${stats.cancelledPct}%`, tone: 'orange' }] },
  ]
}

export function BookingsPage() {
  const navigate = useNavigate()
  const panelRef = useRef<HTMLElement>(null)

  const [draftFilters, setDraftFilters] = useState<BookingFiltersState>(defaultBookingFilters)
  const [filters, setFilters] = useState<BookingFiltersState>(defaultBookingFilters)
  const [currentPage, setCurrentPage] = useState(1)

  const [bookings, setBookings] = useState<BookingListItem[]>([])
  const [stats, setStats] = useState<BookingStats | null>(null)
  const [pagination, setPagination] = useState<BookingPaginationState | null>(null)
  const [listState, setListState] = useState<AdminDataState>('loading')

  const [categories, setCategories] = useState<ServiceCategory[]>([])

  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null)
  const [selectedBooking, setSelectedBooking] = useState<BookingDetail | null>(null)
  const [detailState, setDetailState] = useState<AdminDataState>('loading')

  const [selectedMedia, setSelectedMedia] = useState<BookingMedia | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [message, setMessage] = useState<FormMessageState | null>(null)

  // Also used directly as part of the header's refresh handler - blanks the
  // page and shows the loading state the same way the initial load (and a
  // filter/page change) already does, rather than quietly swapping data in
  // behind a spinner.
  const loadBookings = useCallback(() => {
    setListState('loading')
    getBookings(filters, currentPage, PAGE_SIZE)
      .then((result) => {
        setBookings(result.bookings)
        setStats(result.stats)
        setPagination(result.pagination)
        setListState('ready')
      })
      .catch(() => {
        setListState('error')
      })
  }, [filters, currentPage])

  useEffect(() => {
    loadBookings()
  }, [loadBookings])

  const loadCategoryOptions = useCallback(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  useEffect(() => {
    loadCategoryOptions()
  }, [loadCategoryOptions])

  const handleRefresh = () => {
    loadBookings()
    loadCategoryOptions()
  }

  const loadSelectedBooking = useCallback(() => {
    if (!selectedBookingId) return
    setDetailState('loading')
    getBookingDetail(selectedBookingId)
      .then((detail) => {
        setSelectedBooking(detail)
        setDetailState('ready')
      })
      .catch(() => {
        setDetailState('error')
      })
  }, [selectedBookingId])

  useEffect(() => {
    loadSelectedBooking()
  }, [loadSelectedBooking])

  const applyFilters = () => {
    setFilters(draftFilters)
    setCurrentPage(1)
    setOpenMenuId(null)
    setMessage(null)
  }

  const clearFilters = () => {
    setDraftFilters(defaultBookingFilters)
    setFilters(defaultBookingFilters)
    setCurrentPage(1)
    setOpenMenuId(null)
    setMessage(null)
  }

  const changePage = (page: number) => {
    if (!pagination) return
    setCurrentPage(Math.min(Math.max(page, 1), pagination.totalPages))
    setOpenMenuId(null)
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const openBooking = (booking: BookingListItem) => {
    setSelectedBookingId(booking.id)
    setSelectedBooking(null)
  }

  const closeBooking = () => {
    setSelectedBookingId(null)
    setSelectedBooking(null)
  }

  const copyBookingId = async (booking: BookingListItem) => {
    try {
      await navigator.clipboard.writeText(booking.id)
      setMessage({ kind: 'success', text: `Booking ID #${booking.id} copied.` })
    } catch {
      setMessage({ kind: 'info', text: `Copy is unavailable. Booking ID: #${booking.id}` })
    }
  }

  const printBooking = (booking: BookingListItem) => {
    setSelectedBookingId(booking.id)
    setSelectedBooking(null)
    setMessage({ kind: 'info', text: `Print preview opened for #${booking.id}.` })
    requestAnimationFrame(() => window.print())
  }

  const openPerson = (booking: BookingListItem, kind: 'worker' | 'customer') => {
    setOpenMenuId(null)
    if (kind === 'worker') {
      if (!booking.worker) {
        setMessage({ kind: 'info', text: 'This booking has no worker assigned yet.' })
        return
      }
      navigate('/workers', { state: { workerName: booking.worker.name, bookingId: booking.id } })
      return
    }
    setMessage({ kind: 'info', text: `Customer profile for ${booking.customer.name} will be connected in a later phase.` })
  }

  return (
    <div className="bookings-content">
      <AdminPageHeader
        title="Bookings"
        description="View and manage all service bookings."
        onRefresh={handleRefresh}
      />

      {listState === 'ready' && stats ? (
        <BookingSummaryGrid stats={toStatCards(stats)} />
      ) : (
        <AdminDataStatePanel state={listState === 'ready' ? 'error' : listState} resourceName="booking summary" onRetry={loadBookings} />
      )}

      <BookingFilters filters={draftFilters} categories={categories} onChange={setDraftFilters} onApply={applyFilters} onClear={clearFilters} />
      <FormMessage message={message} />

      <section ref={panelRef} className="bookings-panel" aria-label="Service bookings">
        {listState === 'ready' && pagination ? (
          <>
            <BookingsTable
              bookings={bookings}
              openMenuId={openMenuId}
              onToggleMenu={(id) => setOpenMenuId((current) => current === id ? null : id)}
              onCloseMenu={() => setOpenMenuId(null)}
              onView={openBooking}
              onCopy={copyBookingId}
              onPrint={printBooking}
              onOpenPerson={openPerson}
            />
            <BookingPagination
              currentPage={pagination.currentPage}
              pageSize={pagination.pageSize}
              totalItems={pagination.totalResults}
              totalPages={pagination.totalPages}
              onChange={changePage}
            />
          </>
        ) : (
          <AdminDataStatePanel state={listState === 'ready' ? 'error' : listState} resourceName="bookings" onRetry={loadBookings} />
        )}
      </section>

      {selectedBookingId && (
        <BookingDetailDrawer
          bookingId={selectedBookingId}
          booking={selectedBooking}
          state={detailState}
          onClose={closeBooking}
          onRetry={loadSelectedBooking}
          onPreviewMedia={setSelectedMedia}
        />
      )}
      {selectedMedia && <BookingMediaLightbox media={selectedMedia} onClose={() => setSelectedMedia(null)} />}
    </div>
  )
}
