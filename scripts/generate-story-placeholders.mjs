/**
 * Generates tasteful placeholder PNGs for story pages.
 * Replace any file in public/story/ with final art — same filename, no code changes.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/story')

const pages = [
  { name: '01-cover', label: 'Cover', palette: ['#2F4A6E', '#E8A8B0', '#F7F3EA'] },
  { name: '02-shanghai', label: 'Shanghai', palette: ['#1C1A17', '#C23A2B', '#5C7394'] },
  { name: '03-village', label: 'Village', palette: ['#5F7A4F', '#C5A46E', '#EFE8D8'] },
  { name: '04-chaos', label: 'Chaos', palette: ['#C23A2B', '#E8A8B0', '#F7F3EA'] },
  { name: '05-angel', label: 'Angel', palette: ['#E8A8B0', '#C5A46E', '#FFF8F0'] },
  { name: '06-moving', label: 'Moving', palette: ['#2F4A6E', '#C5A46E', '#EFE8D8'] },
  { name: '07-germany', label: 'Germany', palette: ['#5C7394', '#5F7A4F', '#F7F3EA'] },
  { name: '08-black-forest', label: 'Black Forest', palette: ['#2A3A2A', '#5F7A4F', '#C5A46E'] },
  { name: '09-sevilla', label: 'Sevilla', palette: ['#C23A2B', '#C5A46E', '#F7F3EA'] },
  { name: '10-asia-standoff', label: 'Asia', palette: ['#5A534A', '#D4843A', '#EFE8D8'] },
  { name: '11-truce', label: 'Truce', palette: ['#5F7A4F', '#E8A8B0', '#F7F3EA'] },
  { name: '12-paparazzi', label: 'Paparazzi', palette: ['#2F4A6E', '#C5A46E', '#FFF8F0'] },
  { name: '13-reunion', label: 'Reunion', palette: ['#C23A2B', '#E8A8B0', '#F7F3EA'] },
  { name: '14-portugal', label: 'Portugal', palette: ['#2F6B5A', '#C5A46E', '#EFE8D8'] },
  { name: '15-ending', label: 'Ending', palette: ['#2F4A6E', '#C5A46E', '#F7F3EA'] },
]

/* Match finished story paintings: portrait 3:4 */
const W = 864
const H = 1152

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function svgFor(page, index) {
  const [a, b, c] = page.palette
  const n = String(index + 1).padStart(2, '0')
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="55%" stop-color="${b}"/>
      <stop offset="100%" stop-color="${c}"/>
    </linearGradient>
    <pattern id="wave" width="48" height="24" patternUnits="userSpaceOnUse">
      <path d="M0 12 Q12 0 24 12 T48 12" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#wave)"/>
  <rect x="36" y="36" width="${W - 72}" height="${H - 72}" rx="8" fill="none" stroke="rgba(255,248,242,0.45)" stroke-width="2"/>
  <circle cx="120" cy="120" r="48" fill="rgba(255,255,255,0.12)"/>
  <text x="72" y="210" fill="rgba(255,248,242,0.92)" font-family="Georgia, serif" font-size="28" letter-spacing="4">${n}</text>
  <text x="72" y="270" fill="#FFF8F2" font-family="Georgia, serif" font-size="48">${escapeXml(page.label)}</text>
  <text x="72" y="320" fill="rgba(255,248,242,0.75)" font-family="sans-serif" font-size="20">Gatito’s Big Adventure · placeholder</text>
  <text x="72" y="${H - 72}" fill="rgba(255,248,242,0.55)" font-family="sans-serif" font-size="16">Drop final art as ${page.name}.png</text>
</svg>`
}

await mkdir(outDir, { recursive: true })

for (let i = 0; i < pages.length; i++) {
  const page = pages[i]
  const svg = Buffer.from(svgFor(page, i))
  const out = path.join(outDir, `${page.name}.png`)
  await sharp(svg).png().toFile(out)
  console.log('wrote', out)
}

await writeFile(
  path.join(outDir, 'README.txt'),
  `Replace any of these PNGs with finished Ghibli-style illustrations.
Keep the same base names (01-cover … 15-ending).
.jpg / .jpeg / .webp are also accepted by the app if you prefer.
`,
)

console.log('done')
