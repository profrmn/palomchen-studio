import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { nextPoster, type PosterId } from '../data/posters'
import { useLanguage } from '../i18n'
import {
  allTrayPlaced,
  anyTrayPieceFits,
  canPlace,
  dealTray,
  emptyGrid,
  pieceBounds,
  placePiece,
  previewClears,
  type Cell,
  type TrayPiece,
} from '../lib/blocksEngine'
import {
  addLifetimeLines,
  readBlocksProgress,
  updateBestScore,
  type BlocksProgress,
} from '../lib/blocksProgress'
import { PosterAlbum, PosterUnlockModal } from './PosterAlbum'

const TOUCH_LIFT = 56
const CLEAR_ANIM_MS = 380

type DragState = {
  trayIndex: number
  pointerId: number
  /** Floating piece center in viewport coords */
  x: number
  y: number
  /** Finger offset so piece sits above thumb on touch */
  lift: number
  fromTouch: boolean
}

type ClearFlash = {
  rows: number[]
  cols: number[]
  key: number
}

type ComboToast = {
  n: number
  key: number
}

function trayPieceKey(piece: TrayPiece, index: number) {
  return `${piece.shapeId}-${piece.color}-${index}`
}

export function GatitoBlocks() {
  const { t, tf, lx } = useLanguage()
  const boardRef = useRef<HTMLDivElement>(null)

  const [grid, setGrid] = useState<Cell[][]>(() => emptyGrid())
  const [tray, setTray] = useState<TrayPiece[]>(() => dealTray(emptyGrid()))
  const [score, setScore] = useState(0)
  const [runLines, setRunLines] = useState(0)
  const [progress, setProgress] = useState<BlocksProgress>(() => readBlocksProgress())
  const [gameOver, setGameOver] = useState(false)

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [drag, setDrag] = useState<DragState | null>(null)
  const [hoverCell, setHoverCell] = useState<{ row: number; col: number } | null>(null)
  const [clearFlash, setClearFlash] = useState<ClearFlash | null>(null)
  const [comboToast, setComboToast] = useState<ComboToast | null>(null)

  const [albumOpen, setAlbumOpen] = useState(false)
  const [unlockQueue, setUnlockQueue] = useState<PosterId[]>([])

  const activeUnlock = unlockQueue[0] ?? null
  const next = nextPoster(progress.totalLinesCleared)
  const unlockedCount = progress.unlockedPosterIds.length

  const resetGame = useCallback(() => {
    const fresh = emptyGrid()
    setGrid(fresh)
    setTray(dealTray(fresh))
    setScore(0)
    setRunLines(0)
    setGameOver(false)
    setSelectedIndex(null)
    setDrag(null)
    setHoverCell(null)
    setClearFlash(null)
    setComboToast(null)
  }, [])

  const enqueueUnlocks = useCallback((ids: PosterId[]) => {
    if (ids.length === 0) return
    setUnlockQueue((prev) => {
      const seen = new Set(prev)
      const added = ids.filter((id) => !seen.has(id))
      return added.length ? [...prev, ...added] : prev
    })
  }, [])

  const dismissUnlock = useCallback(() => {
    setUnlockQueue((prev) => prev.slice(1))
  }, [])

  const cellFromPoint = useCallback((clientX: number, clientY: number) => {
    const board = boardRef.current
    if (!board) return null
    const rect = board.getBoundingClientRect()
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return null
    }
    const col = Math.floor(((clientX - rect.left) / rect.width) * 8)
    const row = Math.floor(((clientY - rect.top) / rect.height) * 8)
    if (row < 0 || col < 0 || row > 7 || col > 7) return null
    return { row, col }
  }, [])

  /** Anchor cell for placing a piece under a pointer (top-left of shape near finger). */
  const anchorFromPointer = useCallback(
    (
      piece: TrayPiece,
      clientX: number,
      clientY: number,
      lift: number,
    ): { row: number; col: number } | null => {
      const board = boardRef.current
      if (!board) return null
      const rect = board.getBoundingClientRect()
      const cellW = rect.width / 8
      const cellH = rect.height / 8
      const { rows, cols } = pieceBounds(piece.cells)
      // Center the piece on the lifted pointer
      const cx = clientX
      const cy = clientY - lift
      const top = cy - (rows * cellH) / 2
      const left = cx - (cols * cellW) / 2
      const row = Math.round((top - rect.top) / cellH)
      const col = Math.round((left - rect.left) / cellW)
      return { row, col }
    },
    [],
  )

  const tryPlace = useCallback(
    (trayIndex: number, row: number, col: number) => {
      const piece = tray[trayIndex]
      if (!piece || piece.placed || gameOver) return false

      const result = placePiece(grid, piece, row, col)
      if (!result) return false

      const nextTray = tray.map((p, i) =>
        i === trayIndex ? { ...p, placed: true } : p,
      )
      const pointsGained = result.placePoints + (result.clear?.points ?? 0)
      const linesGained = result.clear?.linesCleared ?? 0
      const finalGrid = result.grid

      setScore((s) => {
        const nextScore = s + pointsGained
        setProgress(updateBestScore(nextScore))
        return nextScore
      })

      // Show placed cells first; if clearing, animate then swap to cleared grid
      if (result.clear) {
        const filled = grid.map((r) => r.slice())
        for (const [dr, dc] of piece.cells) {
          filled[row + dr][col + dc] = piece.color
        }
        setGrid(filled)
        setClearFlash({
          rows: result.clear.rows,
          cols: result.clear.cols,
          key: Date.now(),
        })
        if (result.clear.combo >= 2) {
          setComboToast({ n: result.clear.combo, key: Date.now() })
        }
        window.setTimeout(() => {
          setGrid(finalGrid)
          setClearFlash(null)
        }, CLEAR_ANIM_MS)
        window.setTimeout(() => setComboToast(null), 1200)

        setRunLines((n) => n + linesGained)
        const { progress: nextProgress, newlyUnlocked } = addLifetimeLines(linesGained)
        setProgress(nextProgress)
        enqueueUnlocks(newlyUnlocked)
      } else {
        setGrid(finalGrid)
      }

      let trayAfter = nextTray
      if (allTrayPlaced(nextTray)) {
        trayAfter = dealTray(finalGrid)
      }
      setTray(trayAfter)
      setSelectedIndex(null)
      setHoverCell(null)

      // Game-over check after clear settles (use final grid + new tray)
      const checkOver = () => {
        if (!anyTrayPieceFits(finalGrid, trayAfter)) {
          setGameOver(true)
        }
      }
      if (result.clear) {
        window.setTimeout(checkOver, CLEAR_ANIM_MS + 20)
      } else {
        checkOver()
      }

      return true
    },
    [tray, grid, gameOver, enqueueUnlocks],
  )

  const dragOriginRef = useRef<{ x: number; y: number } | null>(null)
  const didDragRef = useRef(false)

  const onTrayPointerDown = (
    e: ReactPointerEvent<HTMLButtonElement>,
    trayIndex: number,
  ) => {
    if (gameOver) return
    const piece = tray[trayIndex]
    if (!piece || piece.placed) return

    const fromTouch = e.pointerType === 'touch'
    const lift = fromTouch ? TOUCH_LIFT : 0
    e.currentTarget.setPointerCapture(e.pointerId)
    didDragRef.current = false
    dragOriginRef.current = { x: e.clientX, y: e.clientY }
    // Selection is applied on pointerup for taps; drag starts immediately for feel
    setDrag({
      trayIndex,
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY - lift,
      lift,
      fromTouch,
    })
  }

  const onBoardPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Tap-to-place when a piece is selected (no active drag from tray)
    if (drag || selectedIndex === null || gameOver) return
    const piece = tray[selectedIndex]
    if (!piece || piece.placed) return
    const cell = cellFromPoint(e.clientX, e.clientY)
    if (!cell) return
    // Use cell as top-left for tap placement
    tryPlace(selectedIndex, cell.row, cell.col)
  }

  const onBoardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag || selectedIndex === null) return
    const piece = tray[selectedIndex]
    if (!piece || piece.placed) return
    const cell = cellFromPoint(e.clientX, e.clientY)
    if (cell && canPlace(grid, piece.cells, cell.row, cell.col)) {
      setHoverCell(cell)
    } else {
      setHoverCell(null)
    }
  }

  // Global pointer move/up while dragging (works even if pointer leaves the tray button)
  useEffect(() => {
    if (!drag) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== drag.pointerId) return
      e.preventDefault()
      const origin = dragOriginRef.current
      if (origin && Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > 10) {
        didDragRef.current = true
      }
      const piece = tray[drag.trayIndex]
      if (!piece) return
      const x = e.clientX
      const y = e.clientY - drag.lift
      setDrag((d) => (d ? { ...d, x, y } : d))
      const anchor = anchorFromPointer(piece, e.clientX, e.clientY, drag.lift)
      if (anchor && canPlace(grid, piece.cells, anchor.row, anchor.col)) {
        setHoverCell(anchor)
      } else {
        setHoverCell(null)
      }
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== drag.pointerId) return
      const piece = tray[drag.trayIndex]
      const dragged = didDragRef.current
      const anchor = piece
        ? anchorFromPointer(piece, e.clientX, e.clientY, drag.lift)
        : null

      if (
        dragged &&
        piece &&
        anchor &&
        canPlace(grid, piece.cells, anchor.row, anchor.col)
      ) {
        tryPlace(drag.trayIndex, anchor.row, anchor.col)
      } else if (!dragged) {
        // Pure tap: toggle selection for tap-to-place on the board
        setSelectedIndex((prev) => (prev === drag.trayIndex ? null : drag.trayIndex))
      } else {
        // Dragged but missed the board — keep piece selected
        setSelectedIndex(drag.trayIndex)
      }
      setDrag(null)
      setHoverCell(null)
      dragOriginRef.current = null
    }
    window.addEventListener('pointermove', onMove, { passive: false })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [drag, tray, grid, anchorFromPointer, tryPlace])

  const previewPiece =
    drag != null
      ? tray[drag.trayIndex]
      : selectedIndex != null
        ? tray[selectedIndex]
        : null

  const preview =
    previewPiece && hoverCell && !previewPiece.placed
      ? {
          cells: previewPiece.cells,
          color: previewPiece.color,
          row: hoverCell.row,
          col: hoverCell.col,
          valid: canPlace(grid, previewPiece.cells, hoverCell.row, hoverCell.col),
          clears: previewClears(
            grid,
            previewPiece.cells,
            hoverCell.row,
            hoverCell.col,
            previewPiece.color,
          ),
        }
      : null

  const clearRowSet = new Set(clearFlash?.rows ?? [])
  const clearColSet = new Set(clearFlash?.cols ?? [])
  const previewClearRows = new Set(preview?.clears?.rows ?? [])
  const previewClearCols = new Set(preview?.clears?.cols ?? [])

  const progressPct = next
    ? Math.min(
        100,
        Math.round((progress.totalLinesCleared / next.linesRequired) * 100),
      )
    : 100

  return (
    <section className="blocks">
      <header className="blocks__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">弁当</span> · {t('blocksEyebrow')}
          </p>
          <h1 className="blocks__heading">{t('blocksTitle')}</h1>
        </div>
        <div className="blocks__header-actions">
          <button
            type="button"
            className="blocks__album-pill"
            onClick={() => setAlbumOpen(true)}
          >
            <span lang="ja" aria-hidden="true">
              帖
            </span>
            {tf('blocksAlbumBtn', { n: unlockedCount })}
          </button>
          <button type="button" className="btn btn--ghost blocks__new" onClick={resetGame}>
            {t('blocksNewGame')}
          </button>
        </div>
      </header>

      <div className="blocks__progress">
        <div className="blocks__progress-text">
          {next
            ? tf('blocksNextPoster', {
                current: progress.totalLinesCleared,
                next: next.linesRequired,
                title: lx(next.title),
              })
            : t('blocksAllPosters')}
        </div>
        <div
          className="blocks__progress-bar"
          role="progressbar"
          aria-valuenow={progress.totalLinesCleared}
          aria-valuemin={0}
          aria-valuemax={next?.linesRequired ?? progress.totalLinesCleared}
        >
          <span className="blocks__progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="blocks__hud" aria-live="polite">
        <span>
          {t('blocksScore')} <strong>{score}</strong>
        </span>
        <span>
          {t('blocksBest')} <strong>{progress.bestScore}</strong>
        </span>
        <span>
          {t('blocksLines')} <strong>{runLines}</strong>
        </span>
      </div>

      <div className="blocks__stage">
        {comboToast ? (
          <div className="blocks__combo" key={comboToast.key}>
            {tf('blocksCombo', { n: comboToast.n })}
          </div>
        ) : null}

        <div
          ref={boardRef}
          className={`blocks__board ${drag ? 'is-dragging' : ''}`}
          role="grid"
          aria-label={t('blocksBoardAria')}
          onPointerUp={onBoardPointerUp}
          onPointerMove={onBoardPointerMove}
          onPointerLeave={() => {
            if (!drag) setHoverCell(null)
          }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const isClearing = clearRowSet.has(r) || clearColSet.has(c)
              const isPreviewClear = previewClearRows.has(r) || previewClearCols.has(c)
              const isGhost =
                preview?.valid &&
                preview.cells.some(([dr, dc]) => preview.row + dr === r && preview.col + dc === c)
              return (
                <div
                  key={`${r}-${c}`}
                  role="gridcell"
                  className={[
                    'blocks__cell',
                    cell ? `blocks__cell--${cell}` : '',
                    isClearing ? 'is-clearing' : '',
                    isPreviewClear ? 'is-preview-clear' : '',
                    isGhost ? `is-ghost is-ghost--${preview!.color}` : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              )
            }),
          )}
        </div>

        <div className="blocks__tray" role="list" aria-label={t('blocksTrayAria')}>
          {tray.map((piece, index) => {
            const placed = Boolean(piece.placed)
            const selected = selectedIndex === index && !drag
            const dragging = drag?.trayIndex === index
            const { rows, cols } = pieceBounds(piece.cells)
            return (
              <button
                key={trayPieceKey(piece, index)}
                type="button"
                role="listitem"
                className={[
                  'blocks__tray-slot',
                  placed ? 'is-placed' : '',
                  selected ? 'is-selected' : '',
                  dragging ? 'is-dragging' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={placed || gameOver}
                aria-pressed={selected}
                onPointerDown={(e) => onTrayPointerDown(e, index)}
              >
                <span
                  className="blocks__mini-piece"
                  style={{
                    gridTemplateRows: `repeat(${rows}, 14px)`,
                    gridTemplateColumns: `repeat(${cols}, 14px)`,
                  }}
                  aria-hidden="true"
                >
                  {Array.from({ length: rows * cols }, (_, i) => {
                    const rr = Math.floor(i / cols)
                    const cc = i % cols
                    const on = piece.cells.some(([r, c]) => r === rr && c === cc)
                    return (
                      <span
                        key={i}
                        className={
                          on
                            ? `blocks__mini-cell blocks__mini-cell--${piece.color}`
                            : 'blocks__mini-cell blocks__mini-cell--empty'
                        }
                      />
                    )
                  })}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {drag && tray[drag.trayIndex] && !tray[drag.trayIndex].placed
        ? createPortal(
            <FloatingPiece
              piece={tray[drag.trayIndex]}
              x={drag.x}
              y={drag.y}
            />,
            document.body,
          )
        : null}

      {gameOver
        ? createPortal(
            <div className="blocks-over" role="dialog" aria-modal="true" aria-labelledby="blocks-over-title">
              <button
                type="button"
                className="blocks-over__backdrop"
                aria-label={t('close')}
                onClick={resetGame}
              />
              <div className="blocks-over__sheet">
                <p className="eyebrow">
                  <span lang="ja">終了</span> · {t('miniGame')}
                </p>
                <h2 id="blocks-over-title" className="blocks-over__title">
                  {t('blocksGameOver')}
                </h2>
                <p className="blocks-over__body">{t('blocksGameOverBody')}</p>
                <dl className="blocks-over__stats">
                  <div>
                    <dt>{t('blocksScore')}</dt>
                    <dd>{score}</dd>
                  </div>
                  <div>
                    <dt>{t('blocksBest')}</dt>
                    <dd>{progress.bestScore}</dd>
                  </div>
                  <div>
                    <dt>{t('blocksThisRun')}</dt>
                    <dd>{runLines}</dd>
                  </div>
                  <div>
                    <dt>{t('blocksLifetimeLines')}</dt>
                    <dd>{progress.totalLinesCleared}</dd>
                  </div>
                </dl>
                <button type="button" className="btn btn--primary" onClick={resetGame}>
                  <span className="btn__jp" lang="ja">
                    再
                  </span>
                  {t('playAgain')}
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}

      {activeUnlock ? (
        <PosterUnlockModal posterId={activeUnlock} onDismiss={dismissUnlock} />
      ) : null}

      <PosterAlbum
        open={albumOpen}
        unlockedIds={progress.unlockedPosterIds}
        onClose={() => setAlbumOpen(false)}
      />
    </section>
  )
}

function FloatingPiece({
  piece,
  x,
  y,
}: {
  piece: TrayPiece
  x: number
  y: number
}) {
  const { rows, cols } = pieceBounds(piece.cells)
  const size = Math.min(44, Math.max(28, 160 / Math.max(rows, cols)))
  return (
    <div
      className="blocks__float"
      style={{
        left: x,
        top: y,
        width: cols * size,
        height: rows * size,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }, (_, i) => {
        const rr = Math.floor(i / cols)
        const cc = i % cols
        const on = piece.cells.some(([r, c]) => r === rr && c === cc)
        return (
          <span
            key={i}
            className={
              on ? `blocks__float-cell blocks__float-cell--${piece.color}` : 'blocks__float-cell'
            }
          />
        )
      })}
    </div>
  )
}
