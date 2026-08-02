import type { CategoryIconKey } from '../types/dashboard'

export const categoryIconOptions: ReadonlyArray<{ value: CategoryIconKey; label: string }> = [
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'carpentry', label: 'Carpentry' },
  { value: 'ac_repair', label: 'AC Repair' },
  { value: 'painting', label: 'Painting' },
  { value: 'mechanic', label: 'Mechanic' },
  { value: 'gardening', label: 'Gardening' },
  { value: 'appliance_repair', label: 'Appliance Repair' },
  { value: 'cleaning', label: 'Maid / Cleaning' },
  { value: 'computer_repair', label: 'Computer Repair' },
  { value: 'tv_repair', label: 'TV Repair' },
  { value: 'pest_control', label: 'Pest Control' },
  { value: 'home_shifting', label: 'Home Shifting' },
]

export function normalizeFlutterIconName(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^icons\./, '')
    .replace(/[\s-]+/g, '_')
}

export function isValidFlutterIconName(value: string) {
  return /^[a-z][a-z0-9_]*$/.test(normalizeFlutterIconName(value))
}

export function resolveCategoryIconKey(value: string): CategoryIconKey | null {
  const normalizedName = normalizeFlutterIconName(value)
  return isValidFlutterIconName(normalizedName) ? normalizedName : null
}
