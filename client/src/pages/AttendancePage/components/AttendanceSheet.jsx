import AttendanceRow from './AttendanceRow'

function AttendanceSheet({
  students,
  records,
  onSelectStatus,
  onReset,
  onSave,
  onDownloadImage,
  onDownloadPdf,
  onCopyText,
  isExportingImage,
  isCopied,
  savedSummary,
  exportMessage,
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

      <div className="attendance-sheet-footer flex flex-col gap-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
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

          <div className="report-export-group">
            <button
              type="button"
              onClick={onDownloadImage}
              disabled={isExportingImage}
              className="btn-export"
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
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              <span>{isExportingImage ? 'Generating...' : 'Download Image'}</span>
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="btn-export"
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
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="m9 15 3 3 3-3" />
              </svg>
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={onCopyText}
              className="btn-export btn-export-span-mobile"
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
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>

        {(savedSummary || exportMessage) && (
          <div className="attendance-saved-banner text-left">
            {savedSummary && (
              <div>
                Saved for {savedSummary.date} at {savedSummary.time} &mdash;{' '}
                {savedSummary.present} Present, {savedSummary.absent} Absent,{' '}
                {savedSummary.onDuty} On-Duty
              </div>
            )}
            {exportMessage && <div>{exportMessage}</div>}
          </div>
        )}
      </div>
    </div>
  )
}

export default AttendanceSheet
