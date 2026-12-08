import { jsPDF } from 'jspdf'
import fontUrl from './assets/NotoSans-Regular.ttf?url'
import { listSkills, type Profile } from './profile'

const margin = 52
const resumeFont = 'Noto Sans'
const fontFile = 'NotoSans-Regular.ttf'
const ink = '#10264d'
const body = '#29384c'
const clean = (value: string) => value.normalize('NFC').trim().replace(/\s+/g, ' ')

type TextBlock = { text: string; size: number; color: string; gap: number; heading?: boolean; separator?: boolean }

function blocksFor(profile: Profile): TextBlock[] {
  const blocks: TextBlock[] = [{ text: clean(profile.name) || 'Student CV', size: 29, color: ink, gap: 0 }]
  if (profile.major.trim()) blocks.push({ text: clean(profile.major), size: 13, color: body, gap: 3 })

  const sections = [
    { title: 'Education', detail: [profile.university, profile.year].map(clean).filter(Boolean).join(' · ') },
    { title: 'Skills', detail: clean(listSkills(profile.skills).join(', ')) },
    { title: 'Experience & projects', detail: clean(profile.experience) },
  ].filter(section => section.detail)

  for (const [index, section] of sections.entries()) {
    blocks.push({ text: section.title.toUpperCase(), size: 10.5, color: ink, gap: 21, heading: true, separator: index === 0 })
    blocks.push({ text: section.detail, size: 11.5, color: body, gap: 4 })
  }
  return blocks
}

export async function downloadCv(profile: Profile) {
  const response = await fetch(fontUrl, { credentials: 'omit' })
  if (!response.ok) throw new Error('Resume font unavailable')
  const fontBytes = new Uint8Array(await response.arrayBuffer())
  let fontData = ''
  for (let offset = 0; offset < fontBytes.length; offset += 16384) {
    fontData += String.fromCharCode(...fontBytes.subarray(offset, offset + 16384))
  }

  const doc = new jsPDF({ format: 'a4', unit: 'pt', orientation: 'portrait', compress: true, putOnlyUsedFonts: true })
  doc.addFileToVFS(fontFile, fontData)
  doc.addFont(fontFile, resumeFont, 'normal')
  doc.setProperties({ title: 'Student CV' })

  const width = doc.internal.pageSize.getWidth() - margin * 2
  const bottom = doc.internal.pageSize.getHeight() - margin
  const blocks = blocksFor(profile)
  const lineHeight = 1.36

  function measure(scale: number) {
    let y = margin
    return blocks.map(block => {
      const size = block.size * scale
      const font = block.heading ? 'helvetica' : resumeFont
      const style = block.heading ? 'bold' : 'normal'
      doc.setFont(font, style).setFontSize(size)
      const lines: string[] = doc.splitTextToSize(block.text, width)
      const top = y + block.gap
      y = top + lines.length * size * lineHeight
      return { block, font, style, size, lines, top, bottom: y }
    })
  }

  let layout = measure(1)
  for (let scale = 0.95; layout.at(-1)!.bottom > bottom && scale >= 0.7; scale -= 0.05) {
    layout = measure(scale)
  }
  if (layout.at(-1)!.bottom > bottom) throw new Error('Resume content exceeds one A4 page')

  for (const { block, font, style, size, lines, top } of layout) {
    if (block.separator) {
      doc.setDrawColor('#c3cedb').setLineWidth(0.65).line(margin, top - 10, margin + width, top - 10)
    }
    doc.setFont(font, style).setFontSize(size).setTextColor(block.color)
    doc.text(lines, margin, top, { baseline: 'top', lineHeightFactor: lineHeight })
  }
  doc.save('studentjob-cv.pdf')
}
