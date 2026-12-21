import { notes } from '../data/notes'
import { prompts, type Prompt } from '../data/prompts'
import type { Lang } from '../i18n/types'
import { dateLocale, pick } from '../i18n/types'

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

export type ResolvedPrompt = {
  text: string
  hint?: string
}

export type DailyContent = {
  dateKey: string
  index: number
  prompt: ResolvedPrompt
  note: string
}

function resolvePrompt(prompt: Prompt, lang: Lang): ResolvedPrompt {
  return {
    text: pick(lang, prompt.text),
    hint: prompt.hint ? pick(lang, prompt.hint) : undefined,
  }
}

export function getDailyContent(date: Date = new Date(), lang: Lang = 'en'): DailyContent {
  const index = contentIndexForDate(date)
  const prompt = prompts[index]
  const note = notes[index % notes.length]
  return {
    dateKey: toDateKey(date),
    index,
    prompt: resolvePrompt(prompt, lang),
    note: pick(lang, note),
  }
}

export function formatDisplayDate(date: Date = new Date(), lang: Lang = 'en'): string {
  return date.toLocaleDateString(dateLocale(lang), {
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
