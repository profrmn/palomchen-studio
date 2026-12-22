import {
  postersUnlockedByLines,
  type PosterId,
} from '../data/posters'

const STORAGE_KEY = 'palomchen-studio-blocks-progress'

export type BlocksProgress = {
  totalLinesCleared: number
  bestScore: number
  unlockedPosterIds: PosterId[]
}

const DEFAULT: BlocksProgress = {
  totalLinesCleared: 0,
  bestScore: 0,
  unlockedPosterIds: [],
}

function syncUnlocks(progress: BlocksProgress): BlocksProgress {
  const fromLines = postersUnlockedByLines(progress.totalLinesCleared)
  const set = new Set<PosterId>([...progress.unlockedPosterIds, ...fromLines])
  return {
    ...progress,
    unlockedPosterIds: [...set],
  }
}

export function readBlocksProgress(): BlocksProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT }
    const parsed = JSON.parse(raw) as Partial<BlocksProgress>
    const progress: BlocksProgress = {
      totalLinesCleared:
        typeof parsed.totalLinesCleared === 'number' && parsed.totalLinesCleared >= 0
          ? Math.floor(parsed.totalLinesCleared)
          : 0,
      bestScore:
        typeof parsed.bestScore === 'number' && parsed.bestScore >= 0
          ? Math.floor(parsed.bestScore)
          : 0,
      unlockedPosterIds: Array.isArray(parsed.unlockedPosterIds)
        ? (parsed.unlockedPosterIds.filter((id) => typeof id === 'string') as PosterId[])
        : [],
    }
    return syncUnlocks(progress)
  } catch {
    return { ...DEFAULT }
  }
}

export function writeBlocksProgress(progress: BlocksProgress): BlocksProgress {
  const next = syncUnlocks(progress)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    /* ignore private mode */
  }
  return next
}

export function recordRunResult(
  linesThisRun: number,
  score: number,
): { progress: BlocksProgress; newlyUnlocked: PosterId[] } {
  const prev = readBlocksProgress()
  const before = new Set(prev.unlockedPosterIds)
  const progress = writeBlocksProgress({
    totalLinesCleared: prev.totalLinesCleared + Math.max(0, linesThisRun),
    bestScore: Math.max(prev.bestScore, score),
    unlockedPosterIds: prev.unlockedPosterIds,
  })
  const newlyUnlocked = progress.unlockedPosterIds.filter((id) => !before.has(id))
  return { progress, newlyUnlocked }
}

/** Increment lifetime lines mid-run (so poster unlocks can fire immediately). */
export function addLifetimeLines(lines: number): {
  progress: BlocksProgress
  newlyUnlocked: PosterId[]
} {
  if (lines <= 0) {
    const progress = readBlocksProgress()
    return { progress, newlyUnlocked: [] }
  }
  const prev = readBlocksProgress()
  const before = new Set(prev.unlockedPosterIds)
  const progress = writeBlocksProgress({
    ...prev,
    totalLinesCleared: prev.totalLinesCleared + lines,
  })
  const newlyUnlocked = progress.unlockedPosterIds.filter((id) => !before.has(id))
  return { progress, newlyUnlocked }
}

export function updateBestScore(score: number): BlocksProgress {
  const prev = readBlocksProgress()
  if (score <= prev.bestScore) return prev
  return writeBlocksProgress({ ...prev, bestScore: score })
}
