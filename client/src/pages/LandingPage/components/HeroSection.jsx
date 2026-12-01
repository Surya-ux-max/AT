function HeroSection({ onGetStarted }) {
  return (
    <section className="page-container flex flex-col items-center text-center">
      <div className="card max-w-2xl w-full px-8 py-12 sm:px-12 sm:py-16">
        <span className="badge uppercase">Section CSE D</span>

        <h1 className="mt-5 text-navy-950">
          CSE D <span className="text-navy-700">Attendance Tracker</span>
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base sm:text-lg text-slate-600">
          Track daily class attendance quickly and keep student records clear
          and organized.
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onGetStarted}
            className="btn btn-primary"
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
