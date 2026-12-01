import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import AttendancePage from '../pages/AttendancePage/AttendancePage'
import CloudHubPage from '../pages/CloudHubPage/CloudHubPage'
import LandingPage from '../pages/LandingPage/LandingPage'

const ROUTES = {
  HOME: '/',
  HUB: '/hub',
  ATTENDANCE: '/attendance',
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function AppRoutes() {
  const navigate = useNavigate()

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path={ROUTES.HOME}
          element={<LandingPage onGetStarted={() => navigate(ROUTES.HUB)} />}
        />
        <Route
          path={ROUTES.HUB}
          element={
            <CloudHubPage
              onTakeAttendance={() => navigate(ROUTES.ATTENDANCE)}
              onBack={() => navigate(ROUTES.HOME)}
              onHome={() => navigate(ROUTES.HOME)}
            />
          }
        />
        <Route
          path={ROUTES.ATTENDANCE}
          element={
            <AttendancePage
              onBack={() => navigate(ROUTES.HUB)}
              onHome={() => navigate(ROUTES.HOME)}
            />
          }
        />
        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </>
  )
}

export default AppRoutes
