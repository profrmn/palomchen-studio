import { toDateKey } from './daily'

/** Consecutive days ending today (or yesterday if today empty) with a saved drawing */
export function computeStreak(dateKeys: string[], today: Date = new Date()): number {
  if (dateKeys.length === 0) return 0
  const set = new Set(dateKeys)
  let cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const todayKey = toDateKey(cursor)

  if (!set.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1)
    if (!set.has(toDateKey(cursor))) return 0
  }

  let streak = 0
  while (set.has(toDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}
