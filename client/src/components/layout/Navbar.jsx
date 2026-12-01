function Navbar({ onBack, backLabel = 'Back', onBrandClick }) {
  return (
    <header className="navbar">
      <div className="page-container flex items-center justify-between gap-3 py-3 sm:py-4">
        <button
          type="button"
          onClick={onBrandClick}
          className="flex items-center gap-3 text-left bg-transparent border-0 p-0 cursor-pointer"
        >
          <span className="navbar-mark">D</span>
          <div>
            <p className="navbar-title">CSE D</p>
            <p className="navbar-subtitle">Attendance Tracker</p>
          </div>
        </button>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="btn-nav-back"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>{backLabel}</span>
          </button>
        )}
      </div>
    </header>
  )
}

export default Navbar
