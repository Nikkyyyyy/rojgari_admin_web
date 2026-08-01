import type { AdminProfile } from '../types/admin'

export class AdminProfileServiceNotImplementedError extends Error {
  constructor() {
    super('Admin profile loading requires an approved protected backend contract.')
    this.name = 'AdminProfileServiceNotImplementedError'
  }
}

// BACKEND INTEGRATION TODO:
// Load the authenticated admin profile through a protected backend endpoint.
//
// Expected future flow:
// 1. Send the approved authentication credentials or token.
// 2. Receive the admin profile and permission data.
// 3. Map the backend response into the AdminProfile frontend type.
// 4. Handle unauthorized and expired-session responses.
// 5. Keep request logic outside layout components.
export async function loadAdminProfile(): Promise<AdminProfile> {
  throw new AdminProfileServiceNotImplementedError()
}
