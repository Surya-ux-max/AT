import { useState } from 'react'
import AttendancePage from './pages/AttendancePage/AttendancePage'
import CloudHubPage from './pages/CloudHubPage/CloudHubPage'
import LandingPage from './pages/LandingPage/LandingPage'

const PAGES = {
  LANDING: 'landing',
  CLOUD_HUB: 'cloud-hub',
  ATTENDANCE: 'attendance',
}

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.LANDING)

  function navigateTo(page) {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (currentPage === PAGES.CLOUD_HUB) {
    return (
      <CloudHubPage
        onTakeAttendance={() => navigateTo(PAGES.ATTENDANCE)}
        onBack={() => navigateTo(PAGES.LANDING)}
        onHome={() => navigateTo(PAGES.LANDING)}
      />
    )
  }

  if (currentPage === PAGES.ATTENDANCE) {
    return (
      <AttendancePage
        onBack={() => navigateTo(PAGES.CLOUD_HUB)}
        onHome={() => navigateTo(PAGES.LANDING)}
      />
    )
  }

  return <LandingPage onGetStarted={() => navigateTo(PAGES.CLOUD_HUB)} />
}

export default App
