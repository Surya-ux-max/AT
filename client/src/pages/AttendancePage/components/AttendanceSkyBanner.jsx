import RunningNumber from './RunningNumber'

function AttendanceSkyBanner({
  countsRef,
  date,
  time,
  searchQuery,
  onDateChange,
  onTimeChange,
  onSearchChange,
  counts,
  total,
  onMarkAllPresent,
}) {
  const unmarked = total - (counts.present + counts.absent + counts.onDuty)

  return (
    <section className="sky-banner" aria-label="Attendance session details">
      <div className="sky-sun" aria-hidden="true" />

      <div className="relative z-10 pr-16 text-left sm:pr-28">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            CSE D &bull; {total} Students
          </span>
          <span className="sky-cloud-puff hidden sm:inline-block" aria-hidden="true" />
        </div>

        <h1 className="mt-2.5 text-white">Take Attendance</h1>
        <p className="mt-1 text-xs text-white/80 sm:text-sm">
          Set the session date and time, then mark Present, Absent, or On-Duty.
        </p>
      </div>

      <div className="sky-cloud-dock">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
          <label className="block text-left">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900">
              Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(event) => onDateChange(event.target.value)}
              className="input"
            />
          </label>

          <label className="block text-left">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900">
              Time
            </span>
            <input
              type="time"
              value={time}
              onChange={(event) => onTimeChange(event.target.value)}
              className="input"
            />
          </label>

          <label className="block text-left">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900">
              Find Student
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Name or Roll No..."
              className="input"
            />
          </label>
        </div>

        <div
          ref={countsRef}
          className="mt-3.5 flex flex-col gap-3 border-t border-ice-200 pt-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="badge">
              Present: <RunningNumber value={counts.present} />
            </span>
            <span className="badge">
              Absent: <RunningNumber value={counts.absent} />
            </span>
            <span className="badge">
              On-Duty: <RunningNumber value={counts.onDuty} />
            </span>
            <span className="badge">
              Unmarked: <RunningNumber value={unmarked} />
            </span>
          </div>

          <button
            type="button"
            onClick={onMarkAllPresent}
            className="btn btn-secondary w-full sm:w-auto"
          >
            Mark All Present
          </button>
        </div>
      </div>
    </section>
  )
}

export default AttendanceSkyBanner
