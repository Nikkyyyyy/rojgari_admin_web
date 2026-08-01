import type { CategoryIconKey, DashboardStat } from '../types/dashboard'
import type { WorkerListFilters, WorkerListItem, WorkerSortOption } from '../types/worker'

// FRONTEND MOCK DATA:
// This worker data exists only for UI development.
//
// Replace it through workerService after the Django API contract
// for worker listing and detail retrieval is approved.
//
// Do not treat mock IDs, counts, statuses, ratings or availability
// as confirmed backend values.

export const workerSummaryStats: DashboardStat[] = [
  {
    id: 'total-workers',
    title: 'Total Workers',
    value: '128',
    iconKey: 'workers',
    tone: 'purple',
    details: [{ label: 'All registered workers', tone: 'purple' }],
  },
  {
    id: 'verified-workers',
    title: 'Verified',
    value: '98',
    iconKey: 'verified_workers',
    tone: 'green',
    details: [{ label: 'Approved workers', tone: 'green' }],
  },
  {
    id: 'pending-workers',
    title: 'Pending Verification',
    value: '30',
    iconKey: 'pending_workers',
    tone: 'orange',
    details: [{ label: 'Awaiting review', tone: 'orange' }],
  },
  {
    id: 'online-workers',
    title: 'Available Now',
    value: '74',
    iconKey: 'available_workers',
    tone: 'blue',
    details: [{ label: 'Currently online', tone: 'blue' }],
  },
]

export const workerSkillOptions: Array<{ value: CategoryIconKey; label: string }> = [
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrician' },
  { value: 'mechanic', label: 'Mechanic' },
  { value: 'gardening', label: 'Gardening' },
  { value: 'cleaning', label: 'Maid/Cleaning' },
  { value: 'carpentry', label: 'Carpenter' },
  { value: 'painting', label: 'Painting' },
  { value: 'ac_repair', label: 'AC Repair' },
  { value: 'computer_repair', label: 'Computer Repair' },
  { value: 'tv_repair', label: 'TV Repair' },
]

export const workerSortOptions: WorkerSortOption[] = [
  'newest',
  'oldest',
  'name_asc',
  'name_desc',
  'highest_rating',
  'most_completed_jobs',
]

export const defaultWorkerFilters: WorkerListFilters = {
  search: '',
  skill: 'all',
  verification: 'all',
  availability: 'all',
  sort: 'newest',
}

const skill = (name: string, iconKey: CategoryIconKey) => ({ name, iconKey })

const documents = (hasExperienceCertificate: boolean) => [
  { id: 'front', label: 'Citizenship Front', kind: 'citizenship_front' as const, available: true },
  { id: 'back', label: 'Citizenship Back', kind: 'citizenship_back' as const, available: true },
  {
    id: 'experience',
    label: 'Experience Certificate',
    kind: 'experience_certificate' as const,
    available: hasExperienceCertificate,
    optional: true,
  },
]

export const initialWorkersMockData: WorkerListItem[] = [
  {
    id: 'worker-mock-001', name: 'Rajan Sharma', initials: 'RS', avatarTone: 1,
    phone: '9807654321', email: 'rajan@example.com', address: 'Lalitpur, Nepal',
    primarySkill: skill('Plumbing', 'plumbing'), skills: [skill('Plumbing', 'plumbing'), skill('AC Repair', 'ac_repair')],
    yearsOfExperience: 3, verificationStatus: 'verified', availabilityStatus: 'online', accountStatus: 'active',
    completedJobs: 42, averageRating: 4.7, totalReviews: 35, registeredOn: '18 May 2024', registeredTimestamp: 1715990400000,
    about: 'Experienced home-service professional focused on reliable plumbing repairs.', serviceAreas: ['Lalitpur', 'Kathmandu'],
    verificationSubmittedOn: '27 May 2024', verifiedOn: '28 May 2024', verificationNote: 'Identity documents approved.', documents: documents(true),
  },
  {
    id: 'worker-mock-002', name: 'Suman Thapa', initials: 'ST', avatarTone: 2,
    phone: '9801122334', email: 'suman@example.com', address: 'Bhaktapur, Nepal',
    primarySkill: skill('Electrician', 'electrical'), skills: [skill('Electrician', 'electrical'), skill('Computer Repair', 'computer_repair')],
    yearsOfExperience: 4, verificationStatus: 'verified', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 38, averageRating: 4.5, totalReviews: 29, registeredOn: '14 May 2024', registeredTimestamp: 1715644800000,
    about: 'Electrician providing installation, maintenance and household repair services.', serviceAreas: ['Bhaktapur', 'Kathmandu'],
    verificationSubmittedOn: '26 May 2024', verifiedOn: '27 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-003', name: 'Bikash Gurung', initials: 'BG', avatarTone: 3,
    phone: '9809988776', email: 'bikash@example.com', address: 'Kirtipur, Nepal',
    primarySkill: skill('Carpenter', 'carpentry'), skills: [skill('Carpenter', 'carpentry')],
    yearsOfExperience: 2, verificationStatus: 'pending', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 0, averageRating: null, totalReviews: 0, registeredOn: '12 May 2024', registeredTimestamp: 1715472000000,
    about: 'Carpenter specializing in furniture repair and small home installations.', serviceAreas: ['Kirtipur'],
    verificationSubmittedOn: '26 May 2024', verificationNote: 'Awaiting admin review.', documents: documents(false),
  },
  {
    id: 'worker-mock-004', name: 'Dinesh Yadav', initials: 'DY', avatarTone: 4,
    phone: '9803344556', email: 'dinesh@example.com', address: 'Kathmandu, Nepal',
    primarySkill: skill('Mechanic', 'mechanic'), skills: [skill('Mechanic', 'mechanic')],
    yearsOfExperience: 5, verificationStatus: 'verified', availabilityStatus: 'online', accountStatus: 'active',
    completedJobs: 51, averageRating: 4.8, totalReviews: 44, registeredOn: '9 May 2024', registeredTimestamp: 1715212800000,
    about: 'Vehicle mechanic with experience in diagnostics and routine servicing.', serviceAreas: ['Kathmandu', 'Lalitpur'],
    verificationSubmittedOn: '25 May 2024', verifiedOn: '26 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-005', name: 'Nabin Karki', initials: 'NK', avatarTone: 5,
    phone: '9811223344', email: 'nabin@example.com', address: 'Tokha, Nepal',
    primarySkill: skill('AC Repair', 'ac_repair'), skills: [skill('AC Repair', 'ac_repair')],
    yearsOfExperience: 3, verificationStatus: 'rejected', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 0, averageRating: null, totalReviews: 0, registeredOn: '6 May 2024', registeredTimestamp: 1714953600000,
    about: 'AC installation and repair technician.', serviceAreas: ['Tokha', 'Kathmandu'],
    verificationSubmittedOn: '25 May 2024', verificationNote: 'Citizenship image needs to be resubmitted.', documents: documents(false),
  },
  {
    id: 'worker-mock-006', name: 'Prakash Tamang', initials: 'PT', avatarTone: 1,
    phone: '9802233445', email: 'prakash@example.com', address: 'Patan, Nepal',
    primarySkill: skill('Painting', 'painting'), skills: [skill('Painting', 'painting'), skill('Maid/Cleaning', 'cleaning')],
    yearsOfExperience: 4, verificationStatus: 'verified', availabilityStatus: 'online', accountStatus: 'active',
    completedJobs: 29, averageRating: 4.4, totalReviews: 23, registeredOn: '2 May 2024', registeredTimestamp: 1714608000000,
    about: 'Interior and exterior painter offering clean and timely service.', serviceAreas: ['Patan', 'Lalitpur'],
    verificationSubmittedOn: '24 May 2024', verifiedOn: '25 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-007', name: 'Arjun Singh', initials: 'AS', avatarTone: 2,
    phone: '9814455667', email: 'arjun@example.com', address: 'Baneshwor, Nepal',
    primarySkill: skill('Maid/Cleaning', 'cleaning'), skills: [skill('Maid/Cleaning', 'cleaning')],
    yearsOfExperience: 2, verificationStatus: 'pending', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 0, averageRating: null, totalReviews: 0, registeredOn: '29 Apr 2024', registeredTimestamp: 1714348800000,
    about: 'Home cleaning professional available across central Kathmandu.', serviceAreas: ['Baneshwor', 'Kathmandu'],
    verificationSubmittedOn: '24 May 2024', documents: documents(false),
  },
  {
    id: 'worker-mock-008', name: 'Maya Rai', initials: 'MR', avatarTone: 3,
    phone: '9805566778', email: 'maya@example.com', address: 'Budhanilkantha, Nepal',
    primarySkill: skill('Gardening', 'gardening'), skills: [skill('Gardening', 'gardening'), skill('Maid/Cleaning', 'cleaning')],
    yearsOfExperience: 6, verificationStatus: 'verified', availabilityStatus: 'online', accountStatus: 'active',
    completedJobs: 47, averageRating: 4.9, totalReviews: 41, registeredOn: '25 Apr 2024', registeredTimestamp: 1714003200000,
    about: 'Gardener experienced in plant care, pruning and seasonal maintenance.', serviceAreas: ['Budhanilkantha', 'Kathmandu'],
    verificationSubmittedOn: '20 May 2024', verifiedOn: '21 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-009', name: 'Ramesh Shrestha', initials: 'RS', avatarTone: 4,
    phone: '9816677889', email: 'ramesh@example.com', address: 'Bhaktapur, Nepal',
    primarySkill: skill('Computer Repair', 'computer_repair'), skills: [skill('Computer Repair', 'computer_repair'), skill('TV Repair', 'tv_repair')],
    yearsOfExperience: 5, verificationStatus: 'verified', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 34, averageRating: 4.6, totalReviews: 27, registeredOn: '21 Apr 2024', registeredTimestamp: 1713657600000,
    about: 'Computer technician for diagnostics, upgrades and general repairs.', serviceAreas: ['Bhaktapur'],
    verificationSubmittedOn: '18 May 2024', verifiedOn: '19 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-010', name: 'Sunita Magar', initials: 'SM', avatarTone: 5,
    phone: '9807788990', email: 'sunita@example.com', address: 'Kalanki, Nepal',
    primarySkill: skill('TV Repair', 'tv_repair'), skills: [skill('TV Repair', 'tv_repair')],
    yearsOfExperience: 3, verificationStatus: 'pending', availabilityStatus: 'offline', accountStatus: 'active',
    completedJobs: 0, averageRating: null, totalReviews: 0, registeredOn: '17 Apr 2024', registeredTimestamp: 1713312000000,
    about: 'Television repair specialist for common display and power issues.', serviceAreas: ['Kalanki', 'Kathmandu'],
    verificationSubmittedOn: '16 May 2024', documents: documents(false),
  },
  {
    id: 'worker-mock-011', name: 'Hari Adhikari', initials: 'HA', avatarTone: 1,
    phone: '9808899001', email: 'hari@example.com', address: 'Chabahil, Nepal',
    primarySkill: skill('Plumbing', 'plumbing'), skills: [skill('Plumbing', 'plumbing')],
    yearsOfExperience: 7, verificationStatus: 'verified', availabilityStatus: 'online', accountStatus: 'active',
    completedJobs: 63, averageRating: 4.9, totalReviews: 55, registeredOn: '10 Apr 2024', registeredTimestamp: 1712707200000,
    about: 'Senior plumbing technician serving homes and small businesses.', serviceAreas: ['Chabahil', 'Kathmandu'],
    verificationSubmittedOn: '12 May 2024', verifiedOn: '13 May 2024', documents: documents(true),
  },
  {
    id: 'worker-mock-012', name: 'Kabita Lama', initials: 'KL', avatarTone: 2,
    phone: '9819900112', email: 'kabita@example.com', address: 'Kapan, Nepal',
    primarySkill: skill('Electrician', 'electrical'), skills: [skill('Electrician', 'electrical')],
    yearsOfExperience: 2, verificationStatus: 'pending', availabilityStatus: 'offline', accountStatus: 'inactive',
    completedJobs: 0, averageRating: null, totalReviews: 0, registeredOn: '4 Apr 2024', registeredTimestamp: 1712188800000,
    about: 'Electrician focused on household wiring and fixture installation.', serviceAreas: ['Kapan', 'Kathmandu'],
    verificationSubmittedOn: '10 May 2024', verificationNote: 'Profile is awaiting document review.', documents: documents(false),
  },
]
