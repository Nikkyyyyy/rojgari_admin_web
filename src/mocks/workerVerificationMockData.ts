import type {
  VerificationDocument,
  VerificationFilters,
  VerificationPaginationConfig,
  VerificationStatus,
  VerificationTabCounts,
  WorkerVerificationApplication,
} from '../types/verification'

// FRONTEND MOCK DATA:
// This data exists only for UI development.
// Replace it through verificationService after the backend
// endpoint and response contract are approved.
//
// Do not treat mock IDs, counts, document paths or statuses
// as confirmed backend values.

interface WorkerSeed {
  name: string
  skill: string
  submittedDate: string
  submittedDateTime: string
  submittedTimestamp: number
  status: VerificationStatus
  city?: string
}

const documents = (includeExperienceCertificate: boolean): VerificationDocument[] => [
  {
    id: 'citizenship-front',
    title: 'Citizenship Front',
    filename: 'citizenship_front.jpg',
    type: 'image',
    previewVariant: 'citizenship-front',
  },
  {
    id: 'citizenship-back',
    title: 'Citizenship Back',
    filename: 'citizenship_back.jpg',
    type: 'image',
    previewVariant: 'citizenship-back',
  },
  ...(includeExperienceCertificate
    ? [
        {
          id: 'experience-certificate',
          title: 'Experience Certificate',
          filename: 'experience_cert.pdf',
          type: 'pdf' as const,
          previewVariant: 'experience-certificate' as const,
        },
      ]
    : []),
]

const workerSeeds: WorkerSeed[] = [
  { name: 'Rajan Sharma', skill: 'Plumber', submittedDate: '27 May 2024', submittedDateTime: '27 May 2024, 10:30 AM', submittedTimestamp: 1716785100000, status: 'pending', city: 'Lalitpur, Nepal' },
  { name: 'Suman Thapa', skill: 'Electrician', submittedDate: '26 May 2024', submittedDateTime: '26 May 2024, 09:45 AM', submittedTimestamp: 1716696000000, status: 'pending' },
  { name: 'Bikash Gurung', skill: 'Carpenter', submittedDate: '26 May 2024', submittedDateTime: '26 May 2024, 08:20 AM', submittedTimestamp: 1716690900000, status: 'pending' },
  { name: 'Dinesh Yadav', skill: 'Mechanic', submittedDate: '25 May 2024', submittedDateTime: '25 May 2024, 04:15 PM', submittedTimestamp: 1716633000000, status: 'pending' },
  { name: 'Nabin Karki', skill: 'AC Repair', submittedDate: '25 May 2024', submittedDateTime: '25 May 2024, 02:00 PM', submittedTimestamp: 1716624900000, status: 'pending' },
  { name: 'Prakash Tamang', skill: 'Painter', submittedDate: '24 May 2024', submittedDateTime: '24 May 2024, 03:40 PM', submittedTimestamp: 1716537300000, status: 'pending' },
  { name: 'Arjun Singh', skill: 'Cleaner', submittedDate: '24 May 2024', submittedDateTime: '24 May 2024, 11:10 AM', submittedTimestamp: 1716521100000, status: 'pending' },
  { name: 'Milan Rai', skill: 'Gardener', submittedDate: '23 May 2024', submittedDateTime: '23 May 2024, 01:15 PM', submittedTimestamp: 1716442200000, status: 'pending' },
  { name: 'Roshan BK', skill: 'Computer Repair', submittedDate: '23 May 2024', submittedDateTime: '23 May 2024, 10:00 AM', submittedTimestamp: 1716430500000, status: 'pending' },
  { name: 'Kiran Lama', skill: 'TV Repair', submittedDate: '22 May 2024', submittedDateTime: '22 May 2024, 04:25 PM', submittedTimestamp: 1716374400000, status: 'pending' },
  { name: 'Hari Adhikari', skill: 'Plumber', submittedDate: '22 May 2024', submittedDateTime: '22 May 2024, 01:20 PM', submittedTimestamp: 1716363300000, status: 'pending' },
  { name: 'Deepak Chaudhary', skill: 'Electrician', submittedDate: '21 May 2024', submittedDateTime: '21 May 2024, 03:05 PM', submittedTimestamp: 1716279600000, status: 'pending' },
  { name: 'Niraj Shrestha', skill: 'Mechanic', submittedDate: '21 May 2024', submittedDateTime: '21 May 2024, 11:35 AM', submittedTimestamp: 1716267000000, status: 'pending' },
  { name: 'Sagar Khadka', skill: 'Carpenter', submittedDate: '20 May 2024', submittedDateTime: '20 May 2024, 02:10 PM', submittedTimestamp: 1716193500000, status: 'pending' },
  { name: 'Suraj Magar', skill: 'Painter', submittedDate: '20 May 2024', submittedDateTime: '20 May 2024, 09:30 AM', submittedTimestamp: 1716176700000, status: 'pending' },
  { name: 'Bimal Giri', skill: 'Cleaner', submittedDate: '19 May 2024', submittedDateTime: '19 May 2024, 04:05 PM', submittedTimestamp: 1716114000000, status: 'pending' },
  { name: 'Ramesh Khatri', skill: 'Gardener', submittedDate: '19 May 2024', submittedDateTime: '19 May 2024, 12:20 PM', submittedTimestamp: 1716100500000, status: 'pending' },
  { name: 'Ashok Pariyar', skill: 'AC Repair', submittedDate: '18 May 2024', submittedDateTime: '18 May 2024, 03:45 PM', submittedTimestamp: 1716026400000, status: 'pending' },
  { name: 'Bibek Maharjan', skill: 'Computer Repair', submittedDate: '18 May 2024', submittedDateTime: '18 May 2024, 10:15 AM', submittedTimestamp: 1716006600000, status: 'pending' },
  { name: 'Pawan Shah', skill: 'TV Repair', submittedDate: '17 May 2024', submittedDateTime: '17 May 2024, 02:50 PM', submittedTimestamp: 1715936700000, status: 'pending' },
  { name: 'Manoj Bista', skill: 'Plumber', submittedDate: '17 May 2024', submittedDateTime: '17 May 2024, 09:40 AM', submittedTimestamp: 1715917500000, status: 'pending' },
  { name: 'Dipesh Raut', skill: 'Electrician', submittedDate: '16 May 2024', submittedDateTime: '16 May 2024, 04:30 PM', submittedTimestamp: 1715856300000, status: 'pending' },
  { name: 'Kamal Oli', skill: 'Mechanic', submittedDate: '16 May 2024', submittedDateTime: '16 May 2024, 01:05 PM', submittedTimestamp: 1715844000000, status: 'pending' },
  { name: 'Nischal Tamang', skill: 'Carpenter', submittedDate: '15 May 2024', submittedDateTime: '15 May 2024, 03:25 PM', submittedTimestamp: 1715766000000, status: 'pending' },
  { name: 'Anil Basnet', skill: 'Painter', submittedDate: '15 May 2024', submittedDateTime: '15 May 2024, 10:45 AM', submittedTimestamp: 1715749200000, status: 'pending' },
  { name: 'Maya Gurung', skill: 'Cleaner', submittedDate: '14 May 2024', submittedDateTime: '14 May 2024, 02:20 PM', submittedTimestamp: 1715675700000, status: 'verified' },
  { name: 'Puja Karki', skill: 'Gardener', submittedDate: '13 May 2024', submittedDateTime: '13 May 2024, 11:00 AM', submittedTimestamp: 1715577300000, status: 'verified' },
  { name: 'Sanjay Thapa', skill: 'Plumber', submittedDate: '12 May 2024', submittedDateTime: '12 May 2024, 03:10 PM', submittedTimestamp: 1715505900000, status: 'verified' },
  { name: 'Rekha Rai', skill: 'Electrician', submittedDate: '11 May 2024', submittedDateTime: '11 May 2024, 09:35 AM', submittedTimestamp: 1715399400000, status: 'verified' },
  { name: 'Nabin Shahi', skill: 'AC Repair', submittedDate: '10 May 2024', submittedDateTime: '10 May 2024, 01:40 PM', submittedTimestamp: 1715334900000, status: 'verified' },
  { name: 'Rohit Das', skill: 'Mechanic', submittedDate: '9 May 2024', submittedDateTime: '9 May 2024, 04:00 PM', submittedTimestamp: 1715256900000, status: 'rejected' },
  { name: 'Samir Pun', skill: 'Carpenter', submittedDate: '8 May 2024', submittedDateTime: '8 May 2024, 12:30 PM', submittedTimestamp: 1715157900000, status: 'rejected' },
  { name: 'Asha Tamang', skill: 'Painter', submittedDate: '7 May 2024', submittedDateTime: '7 May 2024, 02:45 PM', submittedTimestamp: 1715072400000, status: 'rejected' },
  { name: 'Binod KC', skill: 'Computer Repair', submittedDate: '6 May 2024', submittedDateTime: '6 May 2024, 10:20 AM', submittedTimestamp: 1714962900000, status: 'rejected' },
  { name: 'Sarita Ale', skill: 'TV Repair', submittedDate: '5 May 2024', submittedDateTime: '5 May 2024, 03:15 PM', submittedTimestamp: 1714901400000, status: 'rejected' },
]

function initialsFor(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function emailFor(name: string) {
  return `${name.toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '')}@example.com`
}

export const workerVerificationMockApplications: WorkerVerificationApplication[] = workerSeeds.map(
  (seed, index) => {
    const includeExperienceCertificate = index % 4 !== 3
    const action = seed.status === 'verified' ? 'approved' : 'rejected'

    return {
      id: `verification-mock-${String(index + 1).padStart(3, '0')}`,
      name: seed.name,
      initials: initialsFor(seed.name),
      avatarTone: (index % 6) + 1,
      avatarUrl:
        index % 2 === 0
          ? '/assets/images/technician_avatar.png'
          : '/assets/images/technician.png',
      primarySkill: seed.skill,
      submittedDate: seed.submittedDate,
      submittedDateTime: seed.submittedDateTime,
      submittedTimestamp: seed.submittedTimestamp,
      status: seed.status,
      resubmissionRequested: false,
      phone: `98${String(12345678 + index * 731).slice(-8)}`,
      email: emailFor(seed.name),
      address: seed.city ?? 'Kathmandu, Nepal',
      experience: `${2 + (index % 7)}+ years`,
      dateOfBirth: index === 0 ? '1994-05-12' : `199${index % 8}-0${(index % 8) + 1}-15`,
      skills: [seed.skill, `${seed.skill} Services`, 'Customer Service'],
      about:
        index === 0
          ? 'I provide quality plumbing services.'
          : `I provide reliable ${seed.skill.toLowerCase()} services with attention to safety and quality.`,
      documentCompleteness: includeExperienceCertificate ? 'complete' : 'missing_optional',
      documents: documents(includeExperienceCertificate),
      history:
        seed.status === 'pending'
          ? []
          : [
              {
                id: `history-mock-${index + 1}`,
                action,
                note:
                  seed.status === 'rejected'
                    ? 'Submitted document details require correction.'
                    : undefined,
                actedBy: 'Admin',
                timeLabel: 'Previously',
              },
            ],
    }
  },
)

export const verificationTabCounts: VerificationTabCounts = {
  pending: 30,
  verified: 98,
  rejected: 12,
  resubmit: 8,
  all: 140,
}

export const verificationPagination: VerificationPaginationConfig = {
  pageSize: 5,
}

export const verificationInitialFilters: VerificationFilters = {
  skill: 'all',
  sortOrder: 'newest',
  documentCompleteness: 'all',
}

export const verificationSkillOptions = Array.from(
  new Set(workerVerificationMockApplications.map((application) => application.primarySkill)),
).sort((left, right) => left.localeCompare(right))

