import RunningNumber from './RunningNumber'

function FloatingAttendanceCounter({ isVisible, counts, onScrollTop }) {
  const layers = [
    { key: 'present', label: 'P', fullLabel: 'Present', value: counts.present },
    { key: 'absent', label: 'A', fullLabel: 'Absent', value: counts.absent },
    { key: 'on-duty', label: 'OD', fullLabel: 'On-Duty', value: counts.onDuty },
  ]

  return (
    <aside
      className="floating-counter"
      data-visible={isVisible ? 'true' : 'false'}
      aria-hidden={!isVisible}
      aria-label="Live attendance count"
    >
      <div className="floating-counter-orb">
        {layers.map((layer) => (
          <div
            key={layer.key}
            className="floating-counter-layer"
            data-tone={layer.key}
            title={`${layer.fullLabel}: ${layer.value}`}
          >
            <span className="floating-counter-label">{layer.label}</span>
            <RunningNumber value={layer.value} />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onScrollTop}
        tabIndex={isVisible ? 0 : -1}
        aria-label="Scroll back to top"
        title="Back to top"
        className="floating-counter-top-btn"
      >
        <svg
          width="15"
          height="15"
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
      </button>
    </aside>
  )
}

export default FloatingAttendanceCounter
