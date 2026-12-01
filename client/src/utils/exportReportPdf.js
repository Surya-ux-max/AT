import { ATTENDANCE_STATUS } from '../data/students'
import { buildReportData, triggerBlobDownload } from './reportHelpers'

function escapePdfText(text) {
  return String(text)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
}

function getStatusDisplay(status) {
  if (status === ATTENDANCE_STATUS.PRESENT) {
    return { label: 'Present', rgb: '0.039 0.118 0.247' }
  }
  if (status === ATTENDANCE_STATUS.ABSENT) {
    return { label: 'Absent', rgb: '0.600 0.106 0.106' }
  }
  if (status === ATTENDANCE_STATUS.ON_DUTY) {
    return { label: 'On-Duty', rgb: '0.114 0.306 0.847' }
  }
  return { label: 'Unmarked', rgb: '0.392 0.455 0.545' }
}

function createPdfDocument(pageStreams) {
  const encoder = new TextEncoder()
  const objects = []

  const fontRegularId = 3
  const fontBoldId = 4
  const pageIds = pageStreams.map((_, index) => 5 + index * 2)

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`)
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>\nendobj\n`,
  )
  objects.push(
    `${fontRegularId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
  )
  objects.push(
    `${fontBoldId} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
  )

  pageStreams.forEach((stream, index) => {
    const pageId = pageIds[index]
    const contentId = pageId + 1
    const streamBytes = encoder.encode(stream)

    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    )
    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    )
  })

  const header = '%PDF-1.4\n'
  let body = ''
  const offsets = [0]
  let currentOffset = encoder.encode(header).length

  for (const obj of objects) {
    offsets.push(currentOffset)
    body += obj
    currentOffset += encoder.encode(obj).length
  }

  const xrefStart = currentOffset
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  return new Blob([header + body + xref + trailer], { type: 'application/pdf' })
}

function drawText(commands, text, x, y, size, bold = false, rgb = '0.024 0.071 0.141') {
  const font = bold ? '/F2' : '/F1'
  commands.push(`BT ${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`)
}

function drawRect(commands, x, y, w, h, fillRgb, strokeRgb = null) {
  commands.push(`${fillRgb} rg ${x} ${y} ${w} ${h} re f`)
  if (strokeRgb) {
    commands.push(`${strokeRgb} RG 0.75 w ${x} ${y} ${w} ${h} re S`)
  }
}

export function downloadAttendancePdf(students, records, date, time) {
  const data = buildReportData(students, records, date, time)
  const pages = []
  let commands = []

  // Page 1 Header Banner (Dark Blue)
  drawRect(commands, 36, 738, 523, 72, '0.039 0.118 0.247')
  drawText(commands, 'CSE D - ATTENDANCE REPORT', 52, 784, 17, true, '1 1 1')
  drawText(
    commands,
    `Date: ${data.date}   |   Time: ${data.time}   |   Total Students: ${data.total}`,
    52,
    758,
    10.5,
    false,
    '0.84 0.89 0.98',
  )

  // Summary Boxes
  const summaryCards = [
    { label: 'PRESENT', value: data.counts.present, fill: '0.937 0.965 1.000', text: '0.039 0.118 0.247' },
    { label: 'ABSENT', value: data.counts.absent, fill: '0.996 0.949 0.949', text: '0.600 0.106 0.106' },
    { label: 'ON-DUTY', value: data.counts.onDuty, fill: '0.937 0.965 1.000', text: '0.114 0.306 0.847' },
    { label: 'UNMARKED', value: data.counts.unmarked, fill: '0.973 0.980 0.988', text: '0.278 0.333 0.412' },
  ]

  summaryCards.forEach((card, index) => {
    const x = 36 + index * 133
    drawRect(commands, x, 676, 124, 48, card.fill, '0.886 0.910 0.941')
    drawText(commands, card.label, x + 12, 706, 8.5, true, card.text)
    drawText(commands, String(card.value), x + 12, 686, 16, true, card.text)
  })

  // Absent Students Callout
  let y = 650
  drawText(
    commands,
    `Absent Students (${data.absentStudents.length}):`,
    36,
    y,
    11,
    true,
    '0.600 0.106 0.106',
  )
  y -= 16

  if (data.absentStudents.length === 0) {
    drawText(commands, 'None - Full Attendance', 36, y, 10, false, '0.039 0.118 0.247')
    y -= 24
  } else {
    const absentLine = data.absentStudents
      .map((student) => `${student.rollNo} ${student.name}`)
      .join(', ')
    const maxChars = 92
    for (let i = 0; i < absentLine.length; i += maxChars) {
      drawText(commands, absentLine.slice(i, i + maxChars), 36, y, 9, false, '0.118 0.161 0.231')
      y -= 13
      if (y < 140) break
    }
    y -= 10
  }

  function drawTableHeader(currentCommands, topY) {
    drawRect(currentCommands, 36, topY - 22, 523, 22, '0.024 0.071 0.141')
    drawText(currentCommands, 'ROLL NO', 46, topY - 15, 9, true, '1 1 1')
    drawText(currentCommands, 'STUDENT NAME', 140, topY - 15, 9, true, '1 1 1')
    drawText(currentCommands, 'STATUS', 475, topY - 15, 9, true, '1 1 1')
    return topY - 22
  }

  y = drawTableHeader(commands, y)

  data.rows.forEach((row, index) => {
    if (y - 18 < 48) {
      pages.push(commands.join('\n'))
      commands = []
      drawText(
        commands,
        `CSE D - Attendance Report (${data.date} ${data.time}) - Continued`,
        36,
        804,
        10,
        true,
        '0.039 0.118 0.247',
      )
      y = drawTableHeader(commands, 790)
    }

    const rowBg = index % 2 === 0 ? '1 1 1' : '0.973 0.980 0.988'
    drawRect(commands, 36, y - 18, 523, 18, rowBg, '0.910 0.933 0.961')

    const statusInfo = getStatusDisplay(row.status)
    drawText(commands, row.rollNo, 46, y - 13, 9, false, '0.278 0.333 0.412')
    drawText(commands, row.name, 140, y - 13, 9, true, '0.024 0.071 0.141')
    drawText(commands, statusInfo.label, 475, y - 13, 9, true, statusInfo.rgb)

    y -= 18
  })

  pages.push(commands.join('\n'))

  const pdfBlob = createPdfDocument(pages)
  const filename = `CSE-D-Attendance-${data.date}.pdf`
  triggerBlobDownload(pdfBlob, filename)
  return { filename }
}
