import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppointmentPage from './pages/AppointmentPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.title = pathname === '/appointment' ? 'Request an appointment — dgtlwork' : 'dgtlwork — Digital, made better.'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/appointment.html" element={<Navigate to="/appointment" replace />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
