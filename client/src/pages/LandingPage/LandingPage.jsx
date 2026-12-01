import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'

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
