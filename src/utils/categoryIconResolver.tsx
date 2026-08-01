import {
  MdAcUnit,
  MdBuild,
  MdCleaningServices,
  MdComputer,
  MdElectricalServices,
  MdFormatPaint,
  MdHandyman,
  MdPlumbing,
  MdTv,
  MdYard,
} from 'react-icons/md'
import type { CategoryIconKey } from '../types/dashboard'

const categoryIcons = {
  plumbing: MdPlumbing,
  electrical: MdElectricalServices,
  mechanic: MdBuild,
  gardening: MdYard,
  cleaning: MdCleaningServices,
  carpentry: MdHandyman,
  painting: MdFormatPaint,
  ac_repair: MdAcUnit,
  computer_repair: MdComputer,
  tv_repair: MdTv,
}

// BACKEND INTEGRATION TODO:
// Confirm the shared category icon-key contract with the Flutter
// and Django teams.
//
// The backend should provide a stable semantic icon key.
// Flutter and React should each map that same key to their
// own framework-specific icon implementation.
//
// Do not store React components or Flutter IconData in backend data.
export function CategoryIcon({ iconKey }: { iconKey: CategoryIconKey }) {
  const Icon = categoryIcons[iconKey]
  return <Icon aria-hidden="true" />
}
