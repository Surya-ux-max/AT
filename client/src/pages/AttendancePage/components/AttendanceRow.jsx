import { ATTENDANCE_STATUS } from '../../../data/students'

const STATUS_OPTIONS = [
  { value: ATTENDANCE_STATUS.PRESENT, label: 'Present', shortLabel: 'P' },
  { value: ATTENDANCE_STATUS.ABSENT, label: 'Absent', shortLabel: 'A' },
  { value: ATTENDANCE_STATUS.ON_DUTY, label: 'On-Duty', shortLabel: 'OD' },
]

function AttendanceRow({ student, status, onSelectStatus }) {
  return (
    <div
      className="attendance-grid attendance-row"
      role="radiogroup"
      aria-label={`Attendance for ${student.name}`}
    >
      <div className="min-w-0 pr-2 text-left">
        <span className="attendance-student-name">{student.name}</span>
        <span className="attendance-roll">{student.rollNo}</span>
      </div>

      {STATUS_OPTIONS.map((option) => {
        const isActive = status === option.value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`Mark ${student.name} as ${option.label}`}
            data-status={option.value}
            data-active={isActive ? 'true' : 'false'}
            onClick={() => onSelectStatus(student.id, option.value)}
            className="attendance-choice"
          >
            <span className="sm:hidden">{option.shortLabel}</span>
            <span className="hidden sm:inline">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default AttendanceRow
