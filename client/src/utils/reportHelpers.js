import { ATTENDANCE_STATUS } from '../data/students'

export function getThemeTokens() {
  const styles = getComputedStyle(document.documentElement)
  const readVar = (name, fallback) =>
    styles.getPropertyValue(name).trim() || fallback

  return {
    bgPrimary: readVar('--bg-primary', '#ffffff'),
    bgSurface: readVar('--bg-surface', '#f8fafc'),
    bgTint: readVar('--bg-tint', '#eff6ff'),
    bgTintStrong: readVar('--bg-tint-strong', '#dbeafe'),
    navy950: readVar('--navy-950', '#061224'),
    navy900: readVar('--navy-900', '#0a1e3f'),
    navy800: readVar('--navy-800', '#0f2d5c'),
    navy700: readVar('--navy-700', '#164080'),
    navy600: readVar('--navy-600', '#1d4ed8'),
    textHeading: readVar('--text-heading', '#061224'),
    textPrimary: readVar('--text-primary', '#1e293b'),
    textMuted: readVar('--text-muted', '#475569'),
    borderSubtle: readVar('--border-subtle', '#e2e8f0'),
    borderStrong: readVar('--border-strong', '#cbd5e1'),
    fontSans: readVar(
      '--font-sans',
      'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    ),
    fontMono: readVar('--font-mono', 'ui-monospace, Consolas, monospace'),
  }
}

export function buildReportData(students, records, date, time) {
  const absentStudents = []
  let present = 0
  let absent = 0
  let onDuty = 0
  let unmarked = 0

  const rows = students.map((student) => {
    const status = records[student.id] || ''
    if (status === ATTENDANCE_STATUS.PRESENT) {
      present += 1
    } else if (status === ATTENDANCE_STATUS.ABSENT) {
      absent += 1
      absentStudents.push(student)
    } else if (status === ATTENDANCE_STATUS.ON_DUTY) {
      onDuty += 1
    } else {
      unmarked += 1
    }

    return {
      ...student,
      status,
    }
  })

  return {
    date: date || 'Not set',
    time: time || 'Not set',
    total: students.length,
    counts: { present, absent, onDuty, unmarked },
    absentStudents,
    rows,
  }
}

export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
