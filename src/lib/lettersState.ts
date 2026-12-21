const STORAGE_KEY = 'palomchen-studio-letters-opened'

export function readOpenedLetterIds(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

export function writeOpenedLetterIds(ids: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]))
  } catch {
    /* ignore */
  }
}

export function markLetterOpened(id: string, current: Set<string>): Set<string> {
  if (current.has(id)) return current
  const next = new Set(current)
  next.add(id)
  writeOpenedLetterIds(next)
  return next
}
