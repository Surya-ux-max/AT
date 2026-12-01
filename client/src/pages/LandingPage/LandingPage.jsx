import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import HeroSection from './components/HeroSection'

function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-shell">
      <Navbar />
      <main className="landing-main">
        <HeroSection onGetStarted={onGetStarted} />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
