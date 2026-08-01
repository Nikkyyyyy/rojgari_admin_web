import type { AdminLoginInput } from '../types/auth'

export const mockAdminCredentials = {
  email: 'admin@rojgari.com',
  password: 'Admin@123',
} satisfies Pick<AdminLoginInput, 'email' | 'password'>

