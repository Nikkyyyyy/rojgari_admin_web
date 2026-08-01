import type {
  PaginatedWorkers,
  WorkerAccountStatus,
  WorkerListFilters,
  WorkerListItem,
} from '../types/worker'

// BACKEND INTEGRATION TODO:
// Replace frontend mock data with the approved Django worker API.
//
// Keep inside this service:
// - search and filtering parameters
// - sorting
// - pagination
// - request construction
// - response mapping
// - backend validation error mapping
//
// React components should receive prepared frontend view models.
// Components must not:
// - construct backend URLs
// - read raw tokens
// - determine authorization independently
// - expose private document URLs
//
// The backend must remain authoritative for:
// - worker identity
// - verification
// - availability
// - account state
// - job counts
// - ratings
// - permissions

function notImplemented(operation: string): never {
  throw new Error(`${operation} is not implemented. Backend integration is pending.`)
}

export async function getWorkers(
  _filters: WorkerListFilters,
  _page: number,
  _pageSize: number,
): Promise<PaginatedWorkers> {
  void _filters
  void _page
  void _pageSize
  return notImplemented('Worker listing')
}

export async function getWorkerDetails(_workerId: string): Promise<WorkerListItem> {
  void _workerId
  return notImplemented('Worker detail retrieval')
}

export async function updateWorkerAccountStatus(
  _workerId: string,
  _status: WorkerAccountStatus,
): Promise<WorkerListItem> {
  void _workerId
  void _status
  return notImplemented('Worker account-state update')
}

export async function getWorkerVerificationSummary(_workerId: string): Promise<WorkerListItem> {
  void _workerId
  return notImplemented('Worker verification summary')
}

// BACKEND INTEGRATION TODO:
// Replace frontend filtering with backend-supported worker queries.
//
// Future request parameters may include:
// - search text
// - skill/category
// - verification status
// - availability status
// - sorting
// - page
// - page size
//
// Keep request construction and response mapping inside workerService.
// Do not construct query URLs inside React components.

// BACKEND INTEGRATION TODO:
// Replace in-memory worker pagination with backend pagination.
//
// Expected backend response information:
// - results
// - current page
// - page size
// - total workers
// - total pages
// - next/previous availability

// BACKEND INTEGRATION TODO:
// Submit worker account-state changes through workerService.
//
// The backend must:
// 1. Validate the authenticated admin and permission.
// 2. Confirm the worker exists.
// 3. Validate the requested transition.
// 4. Update account state transactionally.
// 5. Record an admin audit event.
// 6. Return the updated worker representation.
// 7. Notify the worker if required.
//
// Frontend state must never be treated as authoritative.
