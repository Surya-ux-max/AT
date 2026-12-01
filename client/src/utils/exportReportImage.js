import {
  buildReportData,
  escapeXml,
  getThemeTokens,
  triggerBlobDownload,
} from './reportHelpers'

function buildReportStylesheet(tokens) {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .report-root {
      width: 880px;
      padding: 28px;
      background: ${tokens.bgTint};
      font-family: ${tokens.fontSans};
      color: ${tokens.textPrimary};
    }
    .report-card {
      background: ${tokens.bgPrimary};
      border: 1px solid ${tokens.borderSubtle};
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 12px 28px rgba(10, 30, 63, 0.1);
    }
    .report-header {
      position: relative;
      padding: 28px 32px;
      background: linear-gradient(135deg, ${tokens.navy950} 0%, ${tokens.navy800} 60%, ${tokens.navy700} 100%);
      color: #ffffff;
      overflow: hidden;
    }
    .report-sun {
      position: absolute;
      top: -18px;
      right: 28px;
      width: 88px;
      height: 88px;
      border-radius: 9999px;
      background: radial-gradient(circle at 35% 35%, #fffbeb 0%, #fde68a 50%, #f59e0b 100%);
      box-shadow: 0 0 0 14px rgba(253, 230, 138, 0.18);
    }
    .report-badge {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.16);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .report-title {
      margin-top: 10px;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .report-meta {
      margin-top: 8px;
      font-size: 14px;
      color: rgba(255, 255, 255, 0.88);
    }
    .report-body {
      padding: 24px 32px 28px;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
    }
    .summary-box {
      padding: 14px 16px;
      border-radius: 12px;
      background: ${tokens.bgSurface};
      border: 1px solid ${tokens.borderSubtle};
      text-align: center;
    }
    .summary-box.absent-box {
      background: #fef2f2;
      border-color: #fecaca;
    }
    .summary-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: ${tokens.textMuted};
    }
    .summary-box.absent-box .summary-label {
      color: #991b1b;
    }
    .summary-value {
      margin-top: 4px;
      font-size: 24px;
      font-weight: 700;
      color: ${tokens.navy950};
    }
    .summary-box.absent-box .summary-value {
      color: #991b1b;
    }
    .section-heading {
      margin-top: 24px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 15px;
      font-weight: 700;
      color: ${tokens.navy950};
    }
    .absent-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .absent-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border-radius: 10px;
      background: ${tokens.bgPrimary};
      border: 1px solid #fecaca;
      border-left: 4px solid #991b1b;
    }
    .absent-name {
      font-size: 13px;
      font-weight: 700;
      color: ${tokens.navy950};
    }
    .absent-roll {
      font-family: ${tokens.fontMono};
      font-size: 12px;
      font-weight: 600;
      color: #991b1b;
      background: #fef2f2;
      padding: 3px 8px;
      border-radius: 6px;
      flex-shrink: 0;
    }
    .empty-absentees {
      padding: 18px 20px;
      border-radius: 12px;
      background: ${tokens.bgTint};
      border: 1px solid ${tokens.bgTintStrong};
      color: ${tokens.navy900};
      font-size: 14px;
      font-weight: 600;
      text-align: center;
    }
    .report-footer {
      padding: 14px 32px;
      border-top: 1px solid ${tokens.borderSubtle};
      background: ${tokens.bgSurface};
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: ${tokens.textMuted};
    }
  `
}

function buildReportMarkup(data, tokens) {
  const absentMarkup =
    data.absentStudents.length > 0
      ? `<div class="absent-grid">
          ${data.absentStudents
            .map(
              (student) => `
                <div class="absent-item">
                  <span class="absent-name">${escapeXml(student.name)}</span>
                  <span class="absent-roll">${escapeXml(student.rollNo)}</span>
                </div>
              `,
            )
            .join('')}
        </div>`
      : `<div class="empty-absentees">No Absentees &mdash; 100% Present / On-Duty</div>`

  return `
    <div xmlns="http://www.w3.org/1999/xhtml" class="report-root">
      <style>${buildReportStylesheet(tokens)}</style>
      <div class="report-card">
        <div class="report-header">
          <div class="report-sun"></div>
          <span class="report-badge">CSE D &bull; Attendance Report</span>
          <h1 class="report-title">Absentee Summary</h1>
          <p class="report-meta">
            Date: <strong>${escapeXml(data.date)}</strong> &nbsp;&bull;&nbsp;
            Time: <strong>${escapeXml(data.time)}</strong> &nbsp;&bull;&nbsp;
            Total Students: <strong>${data.total}</strong>
          </p>
        </div>

        <div class="report-body">
          <div class="summary-grid">
            <div class="summary-box">
              <div class="summary-label">Present</div>
              <div class="summary-value">${data.counts.present}</div>
            </div>
            <div class="summary-box absent-box">
              <div class="summary-label">Absent</div>
              <div class="summary-value">${data.counts.absent}</div>
            </div>
            <div class="summary-box">
              <div class="summary-label">On-Duty</div>
              <div class="summary-value">${data.counts.onDuty}</div>
            </div>
            <div class="summary-box">
              <div class="summary-label">Unmarked</div>
              <div class="summary-value">${data.counts.unmarked}</div>
            </div>
          </div>

          <div class="section-heading">
            <span>Absent Students (${data.absentStudents.length})</span>
          </div>

          ${absentMarkup}
        </div>

        <div class="report-footer">
          <span>CSE D Attendance Tracker</span>
          <span>Absent Students Listed Only</span>
        </div>
      </div>
    </div>
  `
}

function estimateReportHeight(absentCount) {
  const absentRows = absentCount > 0 ? Math.ceil(absentCount / 2) : 1
  const absentSectionHeight =
    absentCount > 0 ? absentRows * 50 + Math.max(0, absentRows - 1) * 10 : 58
  return 430 + absentSectionHeight
}

function renderFallbackCanvas(data, tokens, width, height) {
  const scale = 2
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale

  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)

  ctx.fillStyle = tokens.bgTint
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = tokens.bgPrimary
  ctx.fillRect(28, 28, width - 56, height - 56)

  ctx.fillStyle = tokens.navy900
  ctx.fillRect(28, 28, width - 56, 128)

  ctx.fillStyle = '#fde68a'
  ctx.beginPath()
  ctx.arc(width - 90, 72, 34, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#ffffff'
  ctx.font = `700 24px ${tokens.fontSans}`
  ctx.fillText('CSE D - Absentee Summary', 56, 86)

  ctx.font = `500 14px ${tokens.fontSans}`
  ctx.fillText(
    `Date: ${data.date}  |  Time: ${data.time}  |  Present: ${data.counts.present}  |  Absent: ${data.counts.absent}  |  On-Duty: ${data.counts.onDuty}`,
    56,
    120,
  )

  ctx.fillStyle = tokens.navy950
  ctx.font = `700 16px ${tokens.fontSans}`
  ctx.fillText(`Absent Students (${data.absentStudents.length})`, 56, 196)

  if (data.absentStudents.length === 0) {
    ctx.fillStyle = tokens.navy800
    ctx.font = `600 15px ${tokens.fontSans}`
    ctx.fillText('No Absentees - Full Attendance', 56, 236)
  } else {
    data.absentStudents.forEach((student, index) => {
      const col = index % 2
      const row = Math.floor(index / 2)
      const x = 56 + col * 392
      const y = 224 + row * 48

      ctx.fillStyle = '#fef2f2'
      ctx.fillRect(x, y, 376, 38)
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(x, y, 4, 38)

      ctx.fillStyle = tokens.navy950
      ctx.font = `700 13px ${tokens.fontSans}`
      ctx.fillText(student.name, x + 14, y + 24)

      ctx.fillStyle = '#991b1b'
      ctx.font = `600 12px ${tokens.fontMono}`
      ctx.fillText(student.rollNo, x + 296, y + 24)
    })
  }

  return canvas
}

async function renderSvgForeignObjectToCanvas(data, tokens, width, height) {
  const markup = buildReportMarkup(data, tokens)
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">
        ${markup}
      </foreignObject>
    </svg>
  `
  const svgBlob = new Blob([svgString], {
    type: 'image/svg+xml;charset=utf-8',
  })
  const svgUrl = URL.createObjectURL(svgBlob)

  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = reject
      image.src = svgUrl
    })

    const scale = 2
    const canvas = document.createElement('canvas')
    canvas.width = width * scale
    canvas.height = height * scale

    const ctx = canvas.getContext('2d')
    ctx.scale(scale, scale)
    ctx.drawImage(img, 0, 0, width, height)
    return canvas
  } finally {
    URL.revokeObjectURL(svgUrl)
  }
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error('PNG conversion failed'))
      }, 'image/png')
    } catch (error) {
      reject(error)
    }
  })
}

export async function downloadAttendanceImage(students, records, date, time) {
  const tokens = getThemeTokens()
  const data = buildReportData(students, records, date, time)
  const width = 880
  const height = estimateReportHeight(data.absentStudents.length)

  let pngBlob
  try {
    const cssCanvas = await renderSvgForeignObjectToCanvas(
      data,
      tokens,
      width,
      height,
    )
    pngBlob = await canvasToPngBlob(cssCanvas)
  } catch {
    const fallbackCanvas = renderFallbackCanvas(data, tokens, width, height)
    pngBlob = await canvasToPngBlob(fallbackCanvas)
  }

  const filename = `CSE-D-Absent-Report-${data.date}.png`
  triggerBlobDownload(pngBlob, filename)
  return { filename, absentCount: data.absentStudents.length }
}
