import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AdminAuthProvider } from './context/AdminAuthProvider'
import './styles/tokens.css'
import './styles/global.css'
import './styles/auth.css'
import './styles/admin-layout.css'
import './styles/dashboard.css'
import './styles/worker-verification.css'
import './styles/workers.css'
import './styles/bookings.css'
import './styles/reports.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AdminAuthProvider>
        <App />
      </AdminAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
