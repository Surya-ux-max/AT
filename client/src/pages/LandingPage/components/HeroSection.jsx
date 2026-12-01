function HeroSection({ onGetStarted }) {
  return (
    <section className="page-container flex flex-col items-center text-center">
      <div className="card w-full max-w-2xl px-5 py-8 sm:px-12 sm:py-16">
        <span className="badge uppercase">Section CSE D</span>

        <h1 className="mt-4 text-navy-950 sm:mt-5">
          CSE D <span className="text-theme-cobalt">Attendance Tracker</span>
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm sm:mt-4 sm:text-lg">
          Track daily class attendance quickly and keep student records clear
          and organized.
        </p>

        <div className="mt-6 flex justify-center sm:mt-8">
          <button
            type="button"
            onClick={onGetStarted}
            className="btn btn-primary w-full sm:w-auto"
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
    </section>
  )
}

export default HeroSection
