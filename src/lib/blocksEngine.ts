/** Pure Block Blast / 1010! engine for an 8×8 board. */

export const GRID_SIZE = 8

export type BlockColor =
  | 'lantern'
  | 'matcha'
  | 'koi'
  | 'sakura'
  | 'sky'
  | 'honey'

export type Cell = BlockColor | null

export type PieceShape = {
  id: string
  /** Relative cell offsets from top-left of bounding box */
  cells: ReadonlyArray<readonly [number, number]>
  color: BlockColor
}

export type TrayPiece = {
  shapeId: string
  cells: ReadonlyArray<readonly [number, number]>
  color: BlockColor
  /** null when already placed this tray cycle */
  placed?: boolean
}

export type ClearResult = {
  rows: number[]
  cols: number[]
  linesCleared: number
  combo: number
  points: number
}

export type PlaceResult = {
  grid: Cell[][]
  clear: ClearResult | null
  cellsPlaced: number
  placePoints: number
}

const COLORS: BlockColor[] = ['lantern', 'matcha', 'koi', 'sakura', 'sky', 'honey']

/** Classic 1010! / Block Blast polyomino catalog. */
export const SHAPES: PieceShape[] = [
  // Singles & lines
  { id: 'dot', cells: [[0, 0]], color: 'honey' },
  { id: 'h2', cells: [[0, 0], [0, 1]], color: 'sky' },
  { id: 'v2', cells: [[0, 0], [1, 0]], color: 'sky' },
  { id: 'h3', cells: [[0, 0], [0, 1], [0, 2]], color: 'matcha' },
  { id: 'v3', cells: [[0, 0], [1, 0], [2, 0]], color: 'matcha' },
  { id: 'h4', cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: 'lantern' },
  { id: 'v4', cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: 'lantern' },
  { id: 'h5', cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], color: 'koi' },
  { id: 'v5', cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], color: 'koi' },
  // Squares
  { id: 'sq2', cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: 'sakura' },
  {
    id: 'sq3',
    cells: [
      [0, 0], [0, 1], [0, 2],
      [1, 0], [1, 1], [1, 2],
      [2, 0], [2, 1], [2, 2],
    ],
    color: 'honey',
  },
  // L shapes
  { id: 'l3', cells: [[0, 0], [1, 0], [1, 1]], color: 'koi' },
  { id: 'l3b', cells: [[0, 1], [1, 0], [1, 1]], color: 'koi' },
  { id: 'l3c', cells: [[0, 0], [0, 1], [1, 0]], color: 'koi' },
  { id: 'l3d', cells: [[0, 0], [0, 1], [1, 1]], color: 'koi' },
  {
    id: 'l4',
    cells: [[0, 0], [1, 0], [2, 0], [2, 1]],
    color: 'lantern',
  },
  {
    id: 'l4b',
    cells: [[0, 1], [1, 1], [2, 0], [2, 1]],
    color: 'lantern',
  },
  {
    id: 'l4c',
    cells: [[0, 0], [0, 1], [1, 0], [2, 0]],
    color: 'lantern',
  },
  {
    id: 'l4d',
    cells: [[0, 0], [0, 1], [1, 1], [2, 1]],
    color: 'lantern',
  },
  {
    id: 'bigL',
    cells: [
      [0, 0], [1, 0], [2, 0],
      [2, 1], [2, 2],
    ],
    color: 'matcha',
  },
  {
    id: 'bigLb',
    cells: [
      [0, 2], [1, 2], [2, 0],
      [2, 1], [2, 2],
    ],
    color: 'matcha',
  },
  {
    id: 'bigLc',
    cells: [
      [0, 0], [0, 1], [0, 2],
      [1, 0], [2, 0],
    ],
    color: 'matcha',
  },
  {
    id: 'bigLd',
    cells: [
      [0, 0], [0, 1], [0, 2],
      [1, 2], [2, 2],
    ],
    color: 'matcha',
  },
  // T shapes
  { id: 't', cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: 'sakura' },
  { id: 'tb', cells: [[0, 1], [1, 0], [1, 1], [1, 2]], color: 'sakura' },
  { id: 'tc', cells: [[0, 0], [1, 0], [1, 1], [2, 0]], color: 'sakura' },
  { id: 'td', cells: [[0, 1], [1, 0], [1, 1], [2, 1]], color: 'sakura' },
  // Z / S
  { id: 'z', cells: [[0, 0], [0, 1], [1, 1], [1, 2]], color: 'sky' },
  { id: 'zb', cells: [[0, 1], [0, 2], [1, 0], [1, 1]], color: 'sky' },
  { id: 's', cells: [[0, 1], [1, 0], [1, 1], [2, 0]], color: 'honey' },
  { id: 'sb', cells: [[0, 0], [1, 0], [1, 1], [2, 1]], color: 'honey' },
  // Plus / corner extras for variety
  {
    id: 'plus',
    cells: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]],
    color: 'lantern',
  },
  {
    id: 'corner2',
    cells: [[0, 0], [0, 1], [1, 0]],
    color: 'sky',
  },
]

export function emptyGrid(): Cell[][] {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => null),
  )
}

export function cloneGrid(grid: Cell[][]): Cell[][] {
  return grid.map((row) => row.slice())
}

export function pieceBounds(cells: ReadonlyArray<readonly [number, number]>) {
  let maxR = 0
  let maxC = 0
  for (const [r, c] of cells) {
    if (r > maxR) maxR = r
    if (c > maxC) maxC = c
  }
  return { rows: maxR + 1, cols: maxC + 1 }
}

export function canPlace(
  grid: Cell[][],
  cells: ReadonlyArray<readonly [number, number]>,
  row: number,
  col: number,
): boolean {
  for (const [dr, dc] of cells) {
    const r = row + dr
    const c = col + dc
    if (r < 0 || c < 0 || r >= GRID_SIZE || c >= GRID_SIZE) return false
    if (grid[r][c] !== null) return false
  }
  return true
}

export function findAnyFit(
  grid: Cell[][],
  cells: ReadonlyArray<readonly [number, number]>,
): { row: number; col: number } | null {
  const { rows, cols } = pieceBounds(cells)
  for (let r = 0; r <= GRID_SIZE - rows; r++) {
    for (let c = 0; c <= GRID_SIZE - cols; c++) {
      if (canPlace(grid, cells, r, c)) return { row: r, col: c }
    }
  }
  return null
}

export function pieceFitsAnywhere(
  grid: Cell[][],
  cells: ReadonlyArray<readonly [number, number]>,
): boolean {
  return findAnyFit(grid, cells) !== null
}

export function anyTrayPieceFits(grid: Cell[][], tray: TrayPiece[]): boolean {
  return tray.some((p) => !p.placed && pieceFitsAnywhere(grid, p.cells))
}

function detectClears(grid: Cell[][]): { rows: number[]; cols: number[] } {
  const rows: number[] = []
  const cols: number[] = []
  for (let r = 0; r < GRID_SIZE; r++) {
    if (grid[r].every((cell) => cell !== null)) rows.push(r)
  }
  for (let c = 0; c < GRID_SIZE; c++) {
    let full = true
    for (let r = 0; r < GRID_SIZE; r++) {
      if (grid[r][c] === null) {
        full = false
        break
      }
    }
    if (full) cols.push(c)
  }
  return { rows, cols }
}

export function previewClears(
  grid: Cell[][],
  cells: ReadonlyArray<readonly [number, number]>,
  row: number,
  col: number,
  color: BlockColor,
): { rows: number[]; cols: number[] } | null {
  if (!canPlace(grid, cells, row, col)) return null
  const next = cloneGrid(grid)
  for (const [dr, dc] of cells) {
    next[row + dr][col + dc] = color
  }
  const clears = detectClears(next)
  if (clears.rows.length === 0 && clears.cols.length === 0) return null
  return clears
}

function clearLines(grid: Cell[][], rows: number[], cols: number[]): Cell[][] {
  const next = cloneGrid(grid)
  const rowSet = new Set(rows)
  const colSet = new Set(cols)
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (rowSet.has(r) || colSet.has(c)) next[r][c] = null
    }
  }
  return next
}

/** Score: cell points + line clear with combo bonus. */
export function scoreClear(linesCleared: number, cellsPlaced: number): {
  placePoints: number
  clearPoints: number
  combo: number
} {
  const placePoints = cellsPlaced
  if (linesCleared <= 0) return { placePoints, clearPoints: 0, combo: 0 }
  const combo = linesCleared
  // Classic-ish: base 10 per line, multiplied by combo
  const clearPoints = linesCleared * 10 * combo
  return { placePoints, clearPoints, combo }
}

export function placePiece(
  grid: Cell[][],
  piece: TrayPiece,
  row: number,
  col: number,
): PlaceResult | null {
  if (!canPlace(grid, piece.cells, row, col)) return null
  const next = cloneGrid(grid)
  for (const [dr, dc] of piece.cells) {
    next[row + dr][col + dc] = piece.color
  }
  const cellsPlaced = piece.cells.length
  const clears = detectClears(next)
  const linesCleared = clears.rows.length + clears.cols.length
  const { placePoints, clearPoints, combo } = scoreClear(linesCleared, cellsPlaced)

  if (linesCleared === 0) {
    return {
      grid: next,
      clear: null,
      cellsPlaced,
      placePoints,
    }
  }

  return {
    grid: clearLines(next, clears.rows, clears.cols),
    clear: {
      rows: clears.rows,
      cols: clears.cols,
      linesCleared,
      combo,
      points: clearPoints,
    },
    cellsPlaced,
    placePoints,
  }
}

function pickColor(prefer?: BlockColor): BlockColor {
  if (prefer && Math.random() < 0.55) return prefer
  return COLORS[Math.floor(Math.random() * COLORS.length)]
}

function shapeToTrayPiece(shape: PieceShape): TrayPiece {
  return {
    shapeId: shape.id,
    cells: shape.cells,
    color: pickColor(shape.color),
  }
}

function randomShape(): PieceShape {
  return SHAPES[Math.floor(Math.random() * SHAPES.length)]
}

/**
 * Deal a fresh tray of 3 pieces.
 * Fairness: if the board still has open cells, guarantee at least one piece
 * that fits somewhere (retry a few times, then force a small fitting piece).
 */
export function dealTray(grid: Cell[][]): TrayPiece[] {
  const tray: TrayPiece[] = []
  for (let i = 0; i < 3; i++) {
    tray.push(shapeToTrayPiece(randomShape()))
  }

  const boardEmpty = grid.every((row) => row.every((c) => c === null))
  const boardFull = grid.every((row) => row.every((c) => c !== null))
  if (boardFull) return tray
  if (anyTrayPieceFits(grid, tray)) return tray

  // Retry random trays
  for (let attempt = 0; attempt < 40; attempt++) {
    for (let i = 0; i < 3; i++) {
      tray[i] = shapeToTrayPiece(randomShape())
    }
    if (anyTrayPieceFits(grid, tray)) return tray
  }

  // Force one small piece that fits
  const smallIds = ['dot', 'h2', 'v2', 'l3', 'corner2', 'sq2']
  const candidates = SHAPES.filter((s) => smallIds.includes(s.id))
  const fitting = candidates.find((s) => pieceFitsAnywhere(grid, s.cells))
  if (fitting) {
    tray[0] = shapeToTrayPiece(fitting)
  } else if (!boardEmpty) {
    // Absolute fallback: single cell if any empty cell exists
    const dot = SHAPES.find((s) => s.id === 'dot')!
    if (pieceFitsAnywhere(grid, dot.cells)) {
      tray[0] = shapeToTrayPiece(dot)
    }
  }

  return tray
}

export function remainingTray(tray: TrayPiece[]): TrayPiece[] {
  return tray.filter((p) => !p.placed)
}

export function allTrayPlaced(tray: TrayPiece[]): boolean {
  return tray.every((p) => p.placed)
}
