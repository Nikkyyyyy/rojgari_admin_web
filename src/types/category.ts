import type { CategoryIconKey } from './dashboard'

export interface ServiceCategory {
  id: string
  name: string
  description: string
  iconName: CategoryIconKey
  /** Controls the order categories appear in the Flutter app (ascending). */
  displayOrder: number
  workerCount: number
}

export interface CategoryFormValues {
  name: string
  description: string
  iconName: CategoryIconKey
  displayOrder: number
}

/**
 * Raw shape returned by the Django admin category endpoints
 * (GET/POST/PATCH `/api/admin/categories/`). Mirrors `CategorySerializer`.
 * `is_active` is accepted by the backend but not surfaced in this admin UI —
 * new categories default to active server-side.
 */
export interface CategoryApiItem {
  id: number
  name: string
  icon: string
  description: string
  is_active: boolean
  display_order: number
  total_workers: number
}

export interface ServiceCategory {
  id: string
  name: string
  description: string
  iconName: CategoryIconKey
  displayOrder: number
  workerCount: number
  isActive: boolean
}
