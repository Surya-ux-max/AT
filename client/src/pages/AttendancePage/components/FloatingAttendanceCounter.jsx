import RunningNumber from './RunningNumber'

function FloatingAttendanceCounter({ isVisible, counts, total, onScrollTop }) {
  const unmarked = total - (counts.present + counts.absent + counts.onDuty)

  const stats = [
    { key: 'present', shortLabel: 'P', label: 'Present', value: counts.present },
    { key: 'absent', shortLabel: 'A', label: 'Absent', value: counts.absent },
    { key: 'on-duty', shortLabel: 'OD', label: 'On-Duty', value: counts.onDuty },
    { key: 'unmarked', shortLabel: 'Left', label: 'Left', value: unmarked },
  ]

  return (
    <aside
      className="floating-counter"
      data-visible={isVisible ? 'true' : 'false'}
      aria-hidden={!isVisible}
      aria-label="Live attendance count"
    >
      <div className="hidden text-center text-[10px] font-bold uppercase tracking-wider text-navy-900 lg:block">
        Live Count
      </div>

      <div className="floating-counter-list">
        {stats.map((stat) => (
          <div
            key={stat.key}
            className="floating-counter-item"
            title={`${stat.label}: ${stat.value}`}
          >
            <span className="flex items-center gap-1">
              <span
                className="floating-counter-dot"
                data-tone={stat.key}
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold text-navy-800 lg:hidden">
                {stat.shortLabel}
              </span>
              <span className="hidden text-[11px] font-semibold text-navy-800 lg:inline">
                {stat.label}
              </span>
            </span>
            <RunningNumber value={stat.value} />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onScrollTop}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Scroll back to top"
        className="floating-counter-top-btn"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
        <span className="hidden lg:inline">Top</span>
      </button>
    </aside>
  )
}

export default FloatingAttendanceCounter
