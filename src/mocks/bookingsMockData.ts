import type { BookingFiltersState, BookingListItem, BookingPerson, BookingStatus } from '../types/booking'
import type { DashboardStat } from '../types/dashboard'

// FRONTEND MOCK DATA:
// This file supports the Bookings UI only. Replace its usage through
// bookingService after the backend contracts are approved.

const customers: BookingPerson[] = [
  { id: 'customer-1', name: 'Aman Shrestha', initials: 'AS', phone: '9801234567', email: 'aman@example.com' },
  { id: 'customer-2', name: 'Riya Gurung', initials: 'RG', phone: '9812345678', email: 'riya@example.com' },
  { id: 'customer-3', name: 'Bikash Karki', initials: 'BK', phone: '9809988776', email: 'bikash.k@example.com' },
  { id: 'customer-4', name: 'Nisha Poudel', initials: 'NP', phone: '9805566778', email: 'nisha@example.com' },
  { id: 'customer-5', name: 'Sujan Rai', initials: 'SR', phone: '9806677889', email: 'sujan@example.com' },
  { id: 'customer-6', name: 'Kabita Magar', initials: 'KM', phone: '9810099887', email: 'kabita@example.com' },
  { id: 'customer-7', name: 'Hari Adhikari', initials: 'HA', phone: '9802233556', email: 'hari.a@example.com' },
  { id: 'customer-8', name: 'Maya Tamang', initials: 'MT', phone: '9861020304', email: 'maya.t@example.com' },
  { id: 'customer-9', name: 'Sagar Bista', initials: 'SB', phone: '9841122334', email: 'sagar@example.com' },
  { id: 'customer-10', name: 'Anu Lama', initials: 'AL', phone: '9867788990', email: 'anu@example.com' },
]

const workers: BookingPerson[] = [
  { id: 'worker-1', name: 'Rajan Sharma', initials: 'RS', phone: '9807654321', email: 'rajan@example.com' },
  { id: 'worker-2', name: 'Suman Thapa', initials: 'ST', phone: '9801122334', email: 'suman@example.com' },
  { id: 'worker-3', name: 'Dinesh Yadav', initials: 'DY', phone: '9803344556', email: 'dinesh@example.com' },
  { id: 'worker-4', name: 'Nabin Karki', initials: 'NK', phone: '9811223344', email: 'nabin@example.com' },
  { id: 'worker-5', name: 'Prakash Tamang', initials: 'PT', phone: '9802233445', email: 'prakash@example.com' },
  { id: 'worker-6', name: 'Maya Rai', initials: 'MR', phone: '9805566778', email: 'maya.r@example.com' },
  { id: 'worker-7', name: 'Bikash Gurung', initials: 'BG', phone: '9809988776', email: 'bikash.g@example.com' },
  { id: 'worker-8', name: 'Hari Adhikari', initials: 'HA', phone: '9808899001', email: 'hari@example.com' },
  { id: 'worker-9', name: 'Sita K.C.', initials: 'SK', phone: '9864455667', email: 'sita@example.com' },
  { id: 'worker-10', name: 'Anil Shahi', initials: 'AS', phone: '9845566778', email: 'anil@example.com' },
]

const categories = [
  { name: 'Plumbing', iconKey: 'plumbing' as const, image: '/assets/images/plumbing_icon.png' },
  { name: 'Electrician', iconKey: 'electrical' as const, image: '/assets/images/electrician_icon.png' },
  { name: 'Mechanic', iconKey: 'mechanic' as const, image: '/assets/images/mechanic_icon.png' },
  { name: 'Gardening', iconKey: 'gardening' as const, image: '/assets/images/gardner_icon.png' },
  { name: 'Maid/Cleaning', iconKey: 'cleaning' as const, image: '/assets/images/maid_icon.png' },
  { name: 'Carpenter', iconKey: 'carpentry' as const, image: '/assets/images/carpainter_icon.png' },
  { name: 'Painting', iconKey: 'painting' as const, image: '/assets/images/painter_icon.png' },
  { name: 'AC Repair', iconKey: 'ac_repair' as const, image: '/assets/images/ac_repair_icon.png' },
  { name: 'Computer Repair', iconKey: 'computer_repair' as const, image: '/assets/images/computer_repair_icon.png' },
  { name: 'TV Repair', iconKey: 'tv_repair' as const, image: '/assets/images/tv_repair_icon.png' },
]

const statuses: BookingStatus[] = ['working', 'on_the_way', 'completed', 'completed', 'cancelled', 'disputed']
const times = ['08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '04:15 PM']
const locations = ['Lalitpur, Nepal', 'Baneshwor, Kathmandu', 'Bhaktapur, Nepal', 'Kirtipur, Kathmandu', 'Boudha, Kathmandu']

function buildTimeline(status: BookingStatus, index: number) {
  const completedCount: Record<BookingStatus, number> = {
    cancelled: 1,
    disputed: 6,
    on_the_way: 3,
    working: 5,
    completed: 6,
  }
  const steps = ['Booking Created', 'Worker Assigned', 'Worker Accepted', 'Worker On The Way', 'Work Started', 'Completed']
  return steps.map((label, stepIndex) => ({
    id: `timeline-${index}-${stepIndex}`,
    label,
    completed: stepIndex < completedCount[status],
    occurredAt: stepIndex < completedCount[status] ? `${24 + (index % 4)} May 2024, ${times[(index + stepIndex) % times.length]}` : undefined,
  }))
}

export const bookingsMockData: BookingListItem[] = Array.from({ length: 42 }, (_, index) => {
  const category = categories[index % categories.length]
  const status = statuses[index % statuses.length]
  const day = 27 - (index % 14)
  return {
    id: `#${1024 - index}`,
    customer: customers[index % customers.length],
    worker: workers[(index * 3) % workers.length],
    category: { name: category.name, iconKey: category.iconKey },
    bookingDate: `2024-05-${String(day).padStart(2, '0')}`,
    bookingDateLabel: `${day} May 2024`,
    scheduledTime: times[index % times.length],
    status,
    amount: status === 'cancelled' ? 0 : 900 + ((index * 150) % 1700),
    serviceDescription: `${category.name} service requested for a residential property. The worker should inspect the issue and complete the approved work safely.`,
    location: locations[index % locations.length],
    notes: index % 3 === 0 ? 'Customer requested a call before arrival.' : 'No additional admin notes.',
    timeline: buildTimeline(status, index),
    media: [
      { id: `media-${index}-1`, src: category.image, alt: `${category.name} booking attachment`, label: 'Issue photo' },
      { id: `media-${index}-2`, src: '/assets/images/verified_and__trusted_professional.png', alt: 'Service reference attachment', label: 'Service reference' },
    ],
  }
})

export const bookingSummaryStats: DashboardStat[] = [
  { id: 'booking-total', title: 'Total Bookings', value: '342', iconKey: 'total_bookings', tone: 'purple', details: [{ label: 'All time', tone: 'purple' }] },
  { id: 'booking-completed', title: 'Completed', value: '285', iconKey: 'booking_completed', tone: 'green', details: [{ label: '83.3%', tone: 'green' }] },
  { id: 'booking-ongoing', title: 'Ongoing', value: '24', iconKey: 'booking_ongoing', tone: 'blue', details: [{ label: '7%', tone: 'blue' }] },
  { id: 'booking-cancelled', title: 'Cancelled', value: '23', iconKey: 'booking_cancelled', tone: 'orange', details: [{ label: '6.7%', tone: 'orange' }] },
  { id: 'booking-disputed', title: 'Disputed', value: '10', iconKey: 'booking_disputed', tone: 'red', details: [{ label: '2.9%', tone: 'red' }] },
]

export const defaultBookingFilters: BookingFiltersState = {
  search: '',
  status: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
}

export const bookingCategoryOptions = categories.map(({ name, iconKey }) => ({ name, iconKey }))

