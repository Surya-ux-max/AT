import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import CloudCard from './components/CloudCard'

function CloudHubPage({ onTakeAttendance, onBack, onHome }) {
  return (
    <div className="landing-shell">
      <Navbar onBack={onBack} backLabel="Home" onBrandClick={onHome} />
      <main className="landing-main">
        <CloudCard onTakeAttendance={onTakeAttendance} />
      </main>
      <Footer />
    </div>
  )
}

export default CloudHubPage
