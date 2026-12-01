import { ATTENDANCE_STATUS } from '../data/students'
import { buildReportData } from './reportHelpers'

export function formatAttendanceText(students, records, date, time) {
  const data = buildReportData(students, records, date, time)
  const onDutyStudents = data.rows.filter(
    (student) => student.status === ATTENDANCE_STATUS.ON_DUTY,
  )

  const lines = [
    'CSE D - Attendance Report',
    `Date: ${data.date} | Time: ${data.time}`,
    `Total: ${data.total} | Present: ${data.counts.present} | Absent: ${data.counts.absent} | On-Duty: ${data.counts.onDuty}`,
  ]

  if (data.counts.unmarked > 0) {
    lines.push(`Unmarked: ${data.counts.unmarked}`)
  }

  lines.push('')
  lines.push(`Absent Students (${data.absentStudents.length}):`)
  if (data.absentStudents.length === 0) {
    lines.push('- None')
  } else {
    data.absentStudents.forEach((student, index) => {
      lines.push(`${index + 1}. ${student.rollNo} - ${student.name}`)
    })
  }

  if (onDutyStudents.length > 0) {
    lines.push('')
    lines.push(`On-Duty Students (${onDutyStudents.length}):`)
    onDutyStudents.forEach((student, index) => {
      lines.push(`${index + 1}. ${student.rollNo} - ${student.name}`)
    })
  }

  return lines.join('\n')
}

function fallbackCopyText(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  const copied = document.execCommand('copy')
  document.body.removeChild(textarea)
  if (!copied) {
    throw new Error('Clipboard copy failed')
  }
}

export async function copyAttendanceDetails(students, records, date, time) {
  const text = formatAttendanceText(students, records, date, time)

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return text
    } catch {
      fallbackCopyText(text)
      return text
    }
  }

  fallbackCopyText(text)
  return text
}
