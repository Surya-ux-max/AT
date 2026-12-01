function CloudCard({ onTakeAttendance }) {
  return (
    <section className="page-container flex flex-col items-center">
      <div className="cloud-wrapper">
        <div className="cloud-lobe-lg" aria-hidden="true" />
        <div className="cloud-lobe-sm" aria-hidden="true" />

        <div className="cloud-body">
          <span className="badge uppercase">CSE D Cloud</span>

          <h1 className="mt-4 text-navy-950">Attendance Hub</h1>

          <p className="mx-auto mt-3 max-w-sm text-sm sm:text-base">
            Open today&apos;s attendance sheet to mark Present, Absent, or
            On-Duty for CSE D students.
          </p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onTakeAttendance}
              className="btn btn-primary w-full sm:w-auto"
            >
              Take Attendance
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
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CloudCard
