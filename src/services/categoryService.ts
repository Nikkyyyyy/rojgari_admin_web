import axiosClient from '../api/axiosClient'
import { extractErrorMessage } from '../api/extractErrorMessage'
import { normalizeFlutterIconName } from '../constants/categoryIconOptions'
import type { CategoryApiItem, CategoryFormValues, ServiceCategory } from '../types/category'

// All paths are relative to the axios baseURL, which already resolves to the
// admin API root (e.g. ".../api/admin/"), the same way verificationService
// calls "workers/…".
const CATEGORIES_PATH = 'categories/'
const categoryPath = (id: string) => `categories/${id}/`

/** Maps a backend category record into the shape the admin UI uses. */
function mapFromApi(item: CategoryApiItem): ServiceCategory {
  return {
    id: String(item.id),
    name: item.name,
    description: item.description,
    iconName: normalizeFlutterIconName(item.icon),
    displayOrder: item.display_order,
    workerCount: item.total_workers,
  }
}

/**
 * Builds the write payload sent to the backend. `is_active` is deliberately
 * omitted — this admin UI doesn't manage visibility, so the backend keeps its
 * existing value (or defaults new categories to active).
 */
function toApiPayload(values: CategoryFormValues) {
  return {
    name: values.name.trim(),
    icon: values.iconName,
    description: values.description.trim(),
    display_order: values.displayOrder,
  }
}

/**
 * GET /api/admin/categories/ — returns every category (active and inactive),
 * unpaginated. Search and pagination are handled client-side in the page.
 */
export async function getCategories(): Promise<ServiceCategory[]> {
  try {
    const response = await axiosClient.get<CategoryApiItem[]>(CATEGORIES_PATH)
    return response.data.map(mapFromApi)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to load categories.'), { cause: error })
  }
}

/** POST /api/admin/categories/ */
export async function createCategory(values: CategoryFormValues): Promise<ServiceCategory> {
  try {
    const response = await axiosClient.post<CategoryApiItem>(CATEGORIES_PATH, toApiPayload(values))
    return mapFromApi(response.data)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to create the category.'), { cause: error })
  }
}

/**
 * PATCH /api/admin/categories/{id}/ — partial update. Sending the whole form
 * is fine (PATCH treats it as a subset); fields not sent (e.g. is_active) are
 * left untouched.
 */
export async function updateCategory(
  categoryId: string,
  values: CategoryFormValues,
): Promise<ServiceCategory> {
  try {
    const response = await axiosClient.patch<CategoryApiItem>(
      categoryPath(categoryId),
      toApiPayload(values),
    )
    return mapFromApi(response.data)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Unable to update the category.'), { cause: error })
  }
}

/**
 * DELETE /api/admin/categories/{id}/ — hard delete.
 *
 * The category (a Skill) is referenced by bookings via a PROTECT foreign key,
 * so deleting one that any booking has used is refused by the backend. Until
 * the backend returns a clean 409 for that case, it currently surfaces as a
 * 500; either way we map it to a friendly "in use" message here.
 */
export async function deleteCategory(categoryId: string): Promise<void> {
  try {
    await axiosClient.delete(categoryPath(categoryId))
  } catch (error) {
    throw new Error(
      extractErrorMessage(
        error,
        'This category is in use by existing bookings and cannot be deleted.',
      ),
      { cause: error },
    )
  }
}
