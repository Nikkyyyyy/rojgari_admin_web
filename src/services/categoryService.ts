import type { CategoryFormValues, ServiceCategory } from '../types/category'

export interface CategoryListParameters {
  search?: string
  page?: number
  pageSize?: number
}

export interface CategoryListResult {
  results: ServiceCategory[]
  total: number
  page: number
  pageSize: number
}

export class CategoryServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django category contract.`)
    this.name = 'CategoryServiceNotImplementedError'
  }
}

// BACKEND INTEGRATION TODO:
// Replace the Categories page mock collection only after the backend team
// confirms the category list, search, pagination and mutation contracts.
//
// Keep request construction, response mapping and safe user-facing error
// mapping in this service. The backend must validate names, semantic icon
// keys, duplicate categories, references from workers/bookings and every
// admin permission before creating, updating or deleting data.
//
// Frontend permission checks improve user experience only. The Django
// backend remains authoritative for category data and every protected action.
// Do not expose raw backend exceptions or sensitive response contents.
//
// Confirm one shared semantic category icon-key contract. The backend should
// store a stable string key; Flutter and React should map that key to their
// own framework-specific icon implementations.
export async function getCategories(
  parameters: CategoryListParameters,
): Promise<CategoryListResult> {
  void parameters
  throw new CategoryServiceNotImplementedError('Category listing')
}

export async function createCategory(values: CategoryFormValues): Promise<ServiceCategory> {
  void values
  throw new CategoryServiceNotImplementedError('Category creation')
}

export async function updateCategory(
  categoryId: string,
  values: CategoryFormValues,
): Promise<ServiceCategory> {
  void categoryId
  void values
  throw new CategoryServiceNotImplementedError('Category update')
}

export async function deleteCategory(categoryId: string): Promise<void> {
  void categoryId
  throw new CategoryServiceNotImplementedError('Category deletion')
}
