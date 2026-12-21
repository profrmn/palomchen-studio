import { notes } from '../data/notes'
import { prompts, type Prompt } from '../data/prompts'

/** Local calendar day as YYYY-MM-DD */
export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** Days since 2026-01-01 UTC (stable index for cycling content) */
export function dayIndex(date: Date = new Date()): number {
  const start = Date.UTC(2026, 0, 1)
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.floor((current - start) / 86_400_000)
}

export function contentIndexForDate(date: Date = new Date()): number {
  const len = prompts.length
  const idx = dayIndex(date) % len
  return idx < 0 ? idx + len : idx
}

export type DailyContent = {
  dateKey: string
  index: number
  prompt: Prompt
  note: string
}

export function getDailyContent(date: Date = new Date()): DailyContent {
  const index = contentIndexForDate(date)
  return {
    dateKey: toDateKey(date),
    index,
    prompt: prompts[index],
    note: notes[index % notes.length],
  }
}

export function formatDisplayDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}
