import AttendanceRow from './AttendanceRow'

function AttendanceSheet({
  students,
  records,
  onSelectStatus,
  onReset,
  onSave,
  savedSummary,
}) {
  return (
    <div className="attendance-sheet">
      <div className="attendance-grid attendance-sheet-header">
        <div className="text-left">Student Name</div>
        <div className="text-center">Present</div>
        <div className="text-center">Absent</div>
        <div className="text-center">On-Duty</div>
      </div>

      <div>
        {students.length > 0 ? (
          students.map((student) => (
            <AttendanceRow
              key={student.id}
              student={student}
              status={records[student.id]}
              onSelectStatus={onSelectStatus}
            />
          ))
        ) : (
          <div className="px-4 py-8 text-center text-sm text-slate-500">
            No matching students found.
          </div>
        )}
      </div>

      <div className="attendance-sheet-footer flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onReset}
            className="btn btn-outline w-full sm:w-auto"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onSave}
            className="btn btn-primary w-full sm:w-auto"
          >
            Save Attendance
          </button>
        </div>

        {savedSummary && (
          <div className="attendance-saved-banner text-left sm:text-right">
            Saved for {savedSummary.date} at {savedSummary.time} &mdash;{' '}
            {savedSummary.present} Present, {savedSummary.absent} Absent,{' '}
            {savedSummary.onDuty} On-Duty
          </div>
        )}
      </div>
    </div>
  )
}

export default AttendanceSheet
