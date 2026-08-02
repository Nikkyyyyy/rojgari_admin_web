import { useMemo, useRef, useState } from 'react'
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
import { bookingSummaryStats, bookingsMockData, defaultBookingFilters } from '../../mocks/bookingsMockData'
import type { FormMessageState } from '../../types/auth'
import type { BookingFiltersState, BookingListItem, BookingMedia } from '../../types/booking'

const pageSize = 7

export function BookingsPage() {
  const navigate = useNavigate()
  const panelRef = useRef<HTMLElement>(null)
  const [draftFilters, setDraftFilters] = useState<BookingFiltersState>(defaultBookingFilters)
  const [filters, setFilters] = useState<BookingFiltersState>(defaultBookingFilters)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedBooking, setSelectedBooking] = useState<BookingListItem | null>(null)
  const [selectedMedia, setSelectedMedia] = useState<BookingMedia | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [message, setMessage] = useState<FormMessageState | null>(null)
  const [dataState, setDataState] = useState<AdminDataState>('ready')

  const filteredBookings = useMemo(() => bookingsMockData.filter((booking) => {
    const search = filters.search.trim().toLowerCase()
    const matchesSearch = !search || [booking.id, booking.customer.name, booking.worker.name].some((value) => value.toLowerCase().includes(search))
    const matchesStatus = filters.status === 'all' || booking.status === filters.status
    const matchesCategory = filters.category === 'all' || booking.category.iconKey === filters.category
    const matchesFrom = !filters.dateFrom || booking.bookingDate >= filters.dateFrom
    const matchesTo = !filters.dateTo || booking.bookingDate <= filters.dateTo
    return matchesSearch && matchesStatus && matchesCategory && matchesFrom && matchesTo
  }), [filters])

  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / pageSize))
  const visibleBookings = filteredBookings.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const applyFilters = () => {
    setFilters(draftFilters)
    setCurrentPage(1)
    setOpenMenuId(null)
    setMessage({ kind: 'info', text: 'Filters applied to frontend mock bookings.' })
  }

  const clearFilters = () => {
    setDraftFilters(defaultBookingFilters)
    setFilters(defaultBookingFilters)
    setCurrentPage(1)
    setOpenMenuId(null)
    setMessage(null)
  }

  const changePage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages))
    setOpenMenuId(null)
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const copyBookingId = async (booking: BookingListItem) => {
    try {
      await navigator.clipboard.writeText(booking.id)
      setMessage({ kind: 'success', text: `Booking ID ${booking.id} copied.` })
    } catch {
      setMessage({ kind: 'info', text: `Copy is unavailable. Booking ID: ${booking.id}` })
    }
  }

  const printBooking = (booking: BookingListItem) => {
    setSelectedBooking(booking)
    setMessage({ kind: 'info', text: `Print preview opened for ${booking.id}.` })
    requestAnimationFrame(() => window.print())
  }

  const openPerson = (booking: BookingListItem, kind: 'worker' | 'customer') => {
    setOpenMenuId(null)
    if (kind === 'worker') {
      navigate('/workers', { state: { workerName: booking.worker.name, bookingId: booking.id } })
      return
    }
    setMessage({ kind: 'info', text: `Customer profile for ${booking.customer.name} will be connected in a later phase.` })
  }

  if (dataState !== 'ready') {
    return (
      <>
        <AdminPageHeader title="Bookings" description="View and manage all service bookings." />
        <AdminDataStatePanel state={dataState} resourceName="bookings" onRetry={() => setDataState('ready')} />
      </>
    )
  }

  return (
    <div className="bookings-content">
      <AdminPageHeader title="Bookings" description="View and manage all service bookings." />
      <BookingSummaryGrid stats={bookingSummaryStats} />
      <BookingFilters filters={draftFilters} onChange={setDraftFilters} onApply={applyFilters} onClear={clearFilters} />
      <FormMessage message={message} />
      <section ref={panelRef} className="bookings-panel" aria-label="Service bookings">
        <BookingsTable
          bookings={visibleBookings}
          openMenuId={openMenuId}
          onToggleMenu={(id) => setOpenMenuId((current) => current === id ? null : id)}
          onCloseMenu={() => setOpenMenuId(null)}
          onView={setSelectedBooking}
          onCopy={copyBookingId}
          onPrint={printBooking}
          onOpenPerson={openPerson}
        />
        <BookingPagination currentPage={currentPage} pageSize={pageSize} totalItems={filteredBookings.length} totalPages={totalPages} onChange={changePage} />
      </section>
      {selectedBooking && <BookingDetailDrawer booking={selectedBooking} onClose={() => setSelectedBooking(null)} onPreviewMedia={setSelectedMedia} />}
      {selectedMedia && <BookingMediaLightbox media={selectedMedia} onClose={() => setSelectedMedia(null)} />}
    </div>
  )
}
