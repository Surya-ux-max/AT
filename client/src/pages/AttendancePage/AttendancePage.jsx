import { useMemo, useState } from 'react'
import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import { ATTENDANCE_STATUS, CSE_D_STUDENTS } from '../../data/students'
import AttendanceMetaBar from './components/AttendanceMetaBar'
import AttendanceSheet from './components/AttendanceSheet'

function getTodayDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getCurrentTime() {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

function createInitialRecords(defaultStatus = '') {
  return Object.fromEntries(
    CSE_D_STUDENTS.map((student) => [student.id, defaultStatus]),
  )
}

function AttendancePage({ onBack, onHome }) {
  const [date, setDate] = useState(getTodayDate)
  const [time, setTime] = useState(getCurrentTime)
  const [records, setRecords] = useState(() => createInitialRecords(''))
  const [savedSummary, setSavedSummary] = useState(null)

  const counts = useMemo(() => {
    let present = 0
    let absent = 0
    let onDuty = 0

    for (const status of Object.values(records)) {
      if (status === ATTENDANCE_STATUS.PRESENT) present += 1
      else if (status === ATTENDANCE_STATUS.ABSENT) absent += 1
      else if (status === ATTENDANCE_STATUS.ON_DUTY) onDuty += 1
    }

    return { present, absent, onDuty }
  }, [records])

  function handleSelectStatus(studentId, status) {
    setSavedSummary(null)
    setRecords((prev) => ({
      ...prev,
      [studentId]: status,
    }))
  }

  function handleMarkAllPresent() {
    setSavedSummary(null)
    setRecords(createInitialRecords(ATTENDANCE_STATUS.PRESENT))
  }

  function handleReset() {
    setSavedSummary(null)
    setRecords(createInitialRecords(''))
  }

  function handleSave() {
    setSavedSummary({
      date,
      time,
      ...counts,
    })
  }

  return (
    <div className="landing-shell">
      <Navbar onBack={onBack} backLabel="Cloud Hub" onBrandClick={onHome} />

      <main className="attendance-main">
        <div className="page-container flex flex-col gap-5">
          <div className="text-left">
            <span className="badge uppercase">CSE D Sheet</span>
            <h1 className="mt-2 text-navy-950">Take Attendance</h1>
          </div>

          <AttendanceMetaBar
            date={date}
            time={time}
            onDateChange={(value) => {
              setSavedSummary(null)
              setDate(value)
            }}
            onTimeChange={(value) => {
              setSavedSummary(null)
              setTime(value)
            }}
            counts={counts}
            total={CSE_D_STUDENTS.length}
            onMarkAllPresent={handleMarkAllPresent}
          />

          <AttendanceSheet
            students={CSE_D_STUDENTS}
            records={records}
            onSelectStatus={handleSelectStatus}
            onReset={handleReset}
            onSave={handleSave}
            savedSummary={savedSummary}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AttendancePage
