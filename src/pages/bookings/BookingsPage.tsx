import { AdminPageHeader } from '../../components/layout/AdminPageHeader'
import { AdminPlaceholderPanel } from '../../components/layout/AdminPlaceholderPanel'

export function BookingsPage() {
  return (
    <>
      <AdminPageHeader title="Bookings" description="View and manage service bookings." />
      <AdminPlaceholderPanel message="Booking management UI will be implemented in a later phase." />
    </>
  )
}
