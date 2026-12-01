function AttendanceMetaBar({
  date,
  time,
  onDateChange,
  onTimeChange,
  counts,
  total,
  onMarkAllPresent,
}) {
  return (
    <div className="attendance-meta-card">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 flex-1 max-w-lg">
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
        </div>

        <button
          type="button"
          onClick={onMarkAllPresent}
          className="btn btn-secondary w-full sm:w-auto"
        >
          Mark All Present
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
        <span className="badge">Total: {total}</span>
        <span className="badge">Present: {counts.present}</span>
        <span className="badge">Absent: {counts.absent}</span>
        <span className="badge">On-Duty: {counts.onDuty}</span>
      </div>
    </div>
  )
}

export default AttendanceMetaBar
