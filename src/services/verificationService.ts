import type {
  VerificationDecisionKind,
  VerificationDocument,
  VerificationFilters,
  VerificationHistoryEntry,
  VerificationStatus,
  WorkerVerificationApplication,
} from '../types/verification'

export class VerificationServiceNotImplementedError extends Error {
  constructor(operation: string) {
    super(`${operation} requires an approved Django worker-verification contract.`)
    this.name = 'VerificationServiceNotImplementedError'
  }
}

export interface VerificationListParameters {
  search?: string
  status?: VerificationStatus
  filters?: VerificationFilters
  page?: number
}

export interface VerificationDecisionInput {
  applicationId: string
  decision: VerificationDecisionKind
  note?: string
}

// BACKEND INTEGRATION TODO:
// Replace frontend mock behavior with the approved Django
// worker-verification API contract.
//
// Keep inside this service:
// - request construction
// - pagination parameters
// - search and filter parameters
// - response mapping
// - backend validation error mapping
//
// Components should receive prepared frontend view models.
// Components must not:
// - build API URLs
// - read raw tokens
// - infer permissions
// - construct private document URLs
//
// The backend must remain authoritative for statuses,
// documents, permissions and audit history.
export async function getVerificationApplications(
  _parameters: VerificationListParameters,
): Promise<WorkerVerificationApplication[]> {
  void _parameters
  throw new VerificationServiceNotImplementedError('Verification application listing')
}

export async function getVerificationApplicationDetails(
  _applicationId: string,
): Promise<WorkerVerificationApplication> {
  void _applicationId
  throw new VerificationServiceNotImplementedError('Verification application details')
}

export async function getVerificationDocumentAccess(
  _applicationId: string,
  _documentId: string,
): Promise<VerificationDocument> {
  void _applicationId
  void _documentId
  throw new VerificationServiceNotImplementedError('Protected verification document access')
}

export async function approveVerificationApplication(
  _input: VerificationDecisionInput,
): Promise<WorkerVerificationApplication> {
  void _input
  throw new VerificationServiceNotImplementedError('Worker verification approval')
}

export async function rejectVerificationApplication(
  _input: VerificationDecisionInput,
): Promise<WorkerVerificationApplication> {
  void _input
  throw new VerificationServiceNotImplementedError('Worker verification rejection')
}

export async function requestVerificationResubmission(
  _input: VerificationDecisionInput,
): Promise<WorkerVerificationApplication> {
  void _input
  throw new VerificationServiceNotImplementedError('Verification document resubmission')
}

export async function getVerificationHistory(
  _applicationId: string,
): Promise<VerificationHistoryEntry[]> {
  void _applicationId
  throw new VerificationServiceNotImplementedError('Verification history')
}
