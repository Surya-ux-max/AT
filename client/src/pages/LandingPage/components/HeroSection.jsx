function HeroSection({ onGetStarted }) {
  return (
    <section className="page-container round-stage">
      <div className="round-orbit-outer">
        <span className="round-orbit-dot round-orbit-dot-top" aria-hidden="true" />
        <span className="round-orbit-dot round-orbit-dot-bottom" aria-hidden="true" />

        <div className="round-hero-orb">
          <span className="badge uppercase">Section CSE D</span>

          <h1 className="round-hero-title">
            CSE D
            <span className="block text-theme-cobalt">Attendance Tracker</span>
          </h1>

          <p className="round-hero-subtitle">
            Track daily class attendance quickly and keep student records
            organized.
          </p>

          <div className="mt-5 sm:mt-7">
            <button
              type="button"
              onClick={onGetStarted}
              className="btn btn-primary btn-pill"
            >
              Get Started
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
