import { useEffect, useMemo, useRef, useState } from 'react'
import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import { ATTENDANCE_STATUS, CSE_D_STUDENTS } from '../../data/students'
import { downloadAttendanceImage } from '../../utils/exportReportImage'
import { downloadAttendancePdf } from '../../utils/exportReportPdf'
import AttendanceSheet from './components/AttendanceSheet'
import AttendanceSkyBanner from './components/AttendanceSkyBanner'
import FloatingAttendanceCounter from './components/FloatingAttendanceCounter'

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
  const [searchQuery, setSearchQuery] = useState('')
  const [records, setRecords] = useState(() => createInitialRecords(''))
  const [savedSummary, setSavedSummary] = useState(null)
  const [exportMessage, setExportMessage] = useState('')
  const [isExportingImage, setIsExportingImage] = useState(false)
  const [showFloatingCounter, setShowFloatingCounter] = useState(false)
  const countsRef = useRef(null)

  useEffect(() => {
    const target = countsRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isScrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        setShowFloatingCounter(isScrolledPast)
      },
      { threshold: 0 },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return CSE_D_STUDENTS
    return CSE_D_STUDENTS.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.rollNo.toLowerCase().includes(query),
    )
  }, [searchQuery])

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
    setExportMessage('')
    setRecords((prev) => ({
      ...prev,
      [studentId]: status,
    }))
  }

  function handleMarkAllPresent() {
    setSavedSummary(null)
    setExportMessage('')
    setRecords(createInitialRecords(ATTENDANCE_STATUS.PRESENT))
  }

  function handleReset() {
    setSavedSummary(null)
    setExportMessage('')
    setRecords(createInitialRecords(''))
  }

  function handleSave() {
    setSavedSummary({
      date,
      time,
      ...counts,
    })
  }

  async function handleDownloadImage() {
    setIsExportingImage(true)
    setExportMessage('')
    try {
      const { filename, absentCount } = await downloadAttendanceImage(
        CSE_D_STUDENTS,
        records,
        date,
        time,
      )
      setExportMessage(
        `Downloaded image "${filename}" (${absentCount} absent listed).`,
      )
    } catch {
      setExportMessage('Unable to generate image report. Please try again.')
    } finally {
      setIsExportingImage(false)
    }
  }

  function handleDownloadPdf() {
    const { filename } = downloadAttendancePdf(
      CSE_D_STUDENTS,
      records,
      date,
      time,
    )
    setExportMessage(`Downloaded PDF "${filename}".`)
  }

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="landing-shell">
      <Navbar onBack={onBack} backLabel="Cloud Hub" onBrandClick={onHome} />

      <main className="attendance-main">
        <div className="page-container flex flex-col gap-5">
          <AttendanceSkyBanner
            countsRef={countsRef}
            date={date}
            time={time}
            searchQuery={searchQuery}
            onDateChange={(value) => {
              setSavedSummary(null)
              setExportMessage('')
              setDate(value)
            }}
            onTimeChange={(value) => {
              setSavedSummary(null)
              setExportMessage('')
              setTime(value)
            }}
            onSearchChange={setSearchQuery}
            counts={counts}
            total={CSE_D_STUDENTS.length}
            onMarkAllPresent={handleMarkAllPresent}
          />

          <AttendanceSheet
            students={filteredStudents}
            records={records}
            onSelectStatus={handleSelectStatus}
            onReset={handleReset}
            onSave={handleSave}
            onDownloadImage={handleDownloadImage}
            onDownloadPdf={handleDownloadPdf}
            isExportingImage={isExportingImage}
            savedSummary={savedSummary}
            exportMessage={exportMessage}
          />
        </div>
      </main>

      <FloatingAttendanceCounter
        isVisible={showFloatingCounter}
        counts={counts}
        onScrollTop={handleScrollTop}
      />

      <Footer />
    </div>
  )
}

export default AttendancePage
