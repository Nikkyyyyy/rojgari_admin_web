import type { CategoryIconKey } from './dashboard'

export interface ServiceCategory {
  id: string
  name: string
  description: string
  iconName: CategoryIconKey
  workerCount: number
}

export interface CategoryFormValues {
  name: string
  description: string
  iconName: CategoryIconKey
}
