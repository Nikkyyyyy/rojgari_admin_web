import { useContext } from 'react'
import { MockAdminAuthContext } from '../context/mockAdminAuthContext'

export function useMockAdminAuth() {
  const context = useContext(MockAdminAuthContext)

  if (!context) {
    throw new Error('useMockAdminAuth must be used within MockAdminAuthProvider.')
  }

  return context
}

