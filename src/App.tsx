import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { setSessionExpiredHandler } from './api/sessionExpiry'
import { SessionExpiredModal } from './components/layout/SessionExpiredModal'
import { useAdminAuth } from './hooks/useAdminAuth'
import { AppRoutes } from './routes/AppRoutes'

function App() {
  const navigate = useNavigate()
  const { signOut } = useAdminAuth()
  const [isSessionExpired, setIsSessionExpired] = useState(false)

  useEffect(() => {
    setSessionExpiredHandler(() => setIsSessionExpired(true))
    return () => setSessionExpiredHandler(null)
  }, [])

  const handleConfirm = () => {
    setIsSessionExpired(false)
    signOut()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <AppRoutes />
      {isSessionExpired && <SessionExpiredModal onConfirm={handleConfirm} />}
    </>
  )
}

export default App
