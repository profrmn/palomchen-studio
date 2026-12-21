import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import type { UiKey } from '../i18n'
import { Gatito } from './Gatito'
import { InkBrushDivider } from './JapaneseMotifs'

const HIGH_SCORE_KEY = 'palomchen-studio-game-high'
const SESSION_SECONDS = 75
const GRAVITY = 2200
const JUMP_V = -780
const GROUND_Y_RATIO = 0.78
const RUN_SPEED_BASE = 220

type Biome = {
  id: string
  labelKey: Extract<UiKey, 'biomeShanghai' | 'biomeBlackForest' | 'biomeSevilla' | 'biomePortugal'>
  sky: [string, string]
  ground: string
  accent: string
}

const BIOMES: Biome[] = [
  {
    id: 'shanghai',
    labelKey: 'biomeShanghai',
    sky: ['#1a2740', '#5c7394'],
    ground: '#3a3a42',
    accent: '#c23a2b',
  },
  {
    id: 'forest',
    labelKey: 'biomeBlackForest',
    sky: ['#2a3a2a', '#5f7a4f'],
    ground: '#3d4f36',
    accent: '#c5a46e',
  },
  {
    id: 'sevilla',
    labelKey: 'biomeSevilla',
    sky: ['#d4843a', '#f3d0d4'],
    ground: '#c5a46e',
    accent: '#c23a2b',
  },
  {
    id: 'portugal',
    labelKey: 'biomePortugal',
    sky: ['#2f6b5a', '#8aa078'],
    ground: '#5f7a4f',
    accent: '#e8a8b0',
  },
]

type Entity =
  | { kind: 'yarn'; x: number; y: number; r: number; taken?: boolean }
  | { kind: 'treat'; x: number; y: number; r: number; taken?: boolean }
  | { kind: 'obstacle'; x: number; y: number; w: number; h: number }
  | { kind: 'asia'; x: number; y: number; r: number; taken?: boolean }

type Phase = 'ready' | 'playing' | 'over'

function readHigh(): number {
  try {
    const n = Number.parseInt(localStorage.getItem(HIGH_SCORE_KEY) ?? '0', 10)
    return Number.isFinite(n) ? n : 0
  } catch {
    return 0
  }
}

function saveHigh(score: number) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score))
  } catch {
    /* ignore */
  }
}

function endLineKey(score: number, high: number): Extract<UiKey, 'endHigh' | 'endGreat' | 'endGood' | 'endSoft'> {
  if (score >= high && score > 0) return 'endHigh'
  if (score >= 400) return 'endGreat'
  if (score >= 200) return 'endGood'
  return 'endSoft'
}

export function Game() {
  const { t, tf } = useLanguage()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const asiaLabelRef = useRef(t('asiaYell'))
  const biomeLabelsRef = useRef<string[]>([])
  const [phase, setPhase] = useState<Phase>('ready')
  const [score, setScore] = useState(0)
  const [high, setHigh] = useState(readHigh)
  const [timeLeft, setTimeLeft] = useState(SESSION_SECONDS)

  const stateRef = useRef({
    phase: 'ready' as Phase,
    score: 0,
    timeLeft: SESSION_SECONDS,
    biomeIndex: 0,
    scroll: 0,
    playerY: 0,
    playerVy: 0,
    onGround: true,
    entities: [] as Entity[],
    spawnTimer: 0,
    asiaTimer: 4,
    invuln: 0,
    hits: 0,
    lastTs: 0,
    width: 360,
    height: 420,
    groundY: 320,
    shownScore: 0,
    shownTime: SESSION_SECONDS,
  })

  const biomeLabels = useMemo(
    () => BIOMES.map((b) => t(b.labelKey)),
    [t],
  )
  const [biomeLabel, setBiomeLabel] = useState(biomeLabels[0])
  const asiaYell = t('asiaYell')

  useEffect(() => {
    asiaLabelRef.current = asiaYell
    biomeLabelsRef.current = biomeLabels
    setBiomeLabel(biomeLabels[stateRef.current.biomeIndex] ?? biomeLabels[0])
  }, [biomeLabels, asiaYell])

  const resize = useCallback(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(280, Math.floor(wrap.clientWidth))
    const h = Math.max(300, Math.floor(Math.min(w * 1.15, window.innerHeight * 0.48)))
    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    const s = stateRef.current
    s.width = w
    s.height = h
    s.groundY = h * GROUND_Y_RATIO
    if (s.phase !== 'playing') {
      s.playerY = s.groundY
    }
  }, [])

  useEffect(() => {
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [resize])

  const resetRun = () => {
    const s = stateRef.current
    s.phase = 'playing'
    s.score = 0
    s.timeLeft = SESSION_SECONDS
    s.biomeIndex = 0
    s.scroll = 0
    s.playerY = s.groundY
    s.playerVy = 0
    s.onGround = true
    s.entities = []
    s.spawnTimer = 0.6
    s.asiaTimer = 5
    s.invuln = 0
    s.hits = 0
    s.lastTs = 0
    s.shownScore = 0
    s.shownTime = SESSION_SECONDS
    setPhase('playing')
    setScore(0)
    setTimeLeft(SESSION_SECONDS)
    setBiomeLabel(biomeLabelsRef.current[0] ?? BIOMES[0].id)
  }

  const jump = () => {
    const s = stateRef.current
    if (s.phase !== 'playing') return
    if (s.onGround) {
      s.playerVy = JUMP_V
      s.onGround = false
    } else if (s.playerVy > -200) {
      // soft mid-air boost once
      s.playerVy = Math.min(s.playerVy, JUMP_V * 0.62)
    }
  }

  const finish = () => {
    const s = stateRef.current
    if (s.phase !== 'playing') return
    s.phase = 'over'
    s.shownScore = s.score
    s.shownTime = Math.ceil(s.timeLeft)
    const nextHigh = Math.max(s.score, readHigh())
    saveHigh(nextHigh)
    setHigh(nextHigh)
    setPhase('over')
    setScore(s.score)
    setTimeLeft(s.shownTime)
  }

  useEffect(() => {
    let raf = 0
    const loop = (ts: number) => {
      const canvas = canvasRef.current
      const ctx = canvas?.getContext('2d')
      const s = stateRef.current
      if (!canvas || !ctx) {
        raf = requestAnimationFrame(loop)
        return
      }

      const dpr = canvas.width / s.width
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (s.phase === 'playing') {
        if (!s.lastTs) s.lastTs = ts
        const dt = Math.min(0.032, (ts - s.lastTs) / 1000)
        s.lastTs = ts

        s.timeLeft -= dt
        if (s.timeLeft <= 0) {
          s.timeLeft = 0
          finish()
        }

        const biomeProgress = Math.floor((SESSION_SECONDS - s.timeLeft) / (SESSION_SECONDS / BIOMES.length))
        const nextBiome = Math.min(BIOMES.length - 1, biomeProgress)
        if (nextBiome !== s.biomeIndex) {
          s.biomeIndex = nextBiome
          setBiomeLabel(biomeLabelsRef.current[nextBiome] ?? BIOMES[nextBiome].id)
        }

        const speed = RUN_SPEED_BASE + s.score * 0.08 + (SESSION_SECONDS - s.timeLeft) * 1.2
        s.scroll += speed * dt

        s.playerVy += GRAVITY * dt
        s.playerY += s.playerVy * dt
        if (s.playerY >= s.groundY) {
          s.playerY = s.groundY
          s.playerVy = 0
          s.onGround = true
        }

        if (s.invuln > 0) s.invuln -= dt

        s.spawnTimer -= dt
        s.asiaTimer -= dt
        if (s.spawnTimer <= 0) {
          spawnEntity(s)
          s.spawnTimer = 0.85 + Math.random() * 0.7
        }
        if (s.asiaTimer <= 0) {
          s.entities.push({
            kind: 'asia',
            x: s.width + 40,
            y: s.groundY - 8,
            r: 22,
          })
          s.asiaTimer = 9 + Math.random() * 6
        }

        const px = s.width * 0.22
        const pr = 22
        for (const e of s.entities) {
          e.x -= speed * dt
          if (e.kind === 'obstacle') {
            if (s.invuln <= 0 && circleRect(px, s.playerY - pr, pr, e.x, e.y - e.h, e.w, e.h)) {
              s.hits += 1
              s.invuln = 1.1
              s.score = Math.max(0, s.score - 15)
              if (s.hits >= 3) finish()
            }
          } else if (!e.taken) {
            const ey = e.kind === 'asia' ? e.y - e.r : e.y
            if (dist(px, s.playerY - pr, e.x, ey) < pr + e.r * 0.85) {
              e.taken = true
              if (e.kind === 'yarn') s.score += 10
              if (e.kind === 'treat') s.score += 25
              if (e.kind === 'asia') s.score += 50
            }
          }
        }
        s.entities = s.entities.filter((e) => e.x > -80 && !(e.kind !== 'obstacle' && e.taken))

        if (s.score !== s.shownScore) {
          s.shownScore = s.score
          setScore(s.score)
        }
        const shownTime = Math.ceil(s.timeLeft)
        if (shownTime !== s.shownTime) {
          s.shownTime = shownTime
          setTimeLeft(shownTime)
        }
      } else {
        s.lastTs = 0
      }

      drawFrame(ctx, s, asiaLabelRef.current)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="game">
      <header className="game__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">遊び</span> · {t('miniGame')}
          </p>
          <h1 className="game__heading">
            <span className="heading-jp" lang="ja">
              冒険
            </span>
            {t('gameTitle')}
          </h1>
          <p className="game__sub">{t('gameSub')}</p>
        </div>
        <div className="streak" title={t('highScore')}>
          <span className="streak__count">{high}</span>
          <span className="streak__label">
            <span lang="ja">最高</span> {t('best')}
          </span>
        </div>
      </header>

      <InkBrushDivider className="section-brush" />

      <div className="game__hud">
        <span>{tf('score', { n: score })}</span>
        <span>{biomeLabel}</span>
        <span>{phase === 'ready' ? `${SESSION_SECONDS}s` : `${timeLeft}s`}</span>
      </div>

      <div
        ref={wrapRef}
        className="game__canvas-wrap"
        onPointerDown={(e) => {
          e.preventDefault()
          if (phase === 'ready') resetRun()
          else if (phase === 'playing') jump()
        }}
      >
        <canvas ref={canvasRef} className="game__canvas" aria-label={t('gameCanvasAria')} />
        {phase === 'ready' ? (
          <div className="game__overlay">
            <Gatito mood="wave" size={72} />
            <p className="game__overlay-title">{t('readyGatito')}</p>
            <p className="game__overlay-body">{t('gameIntro')}</p>
            <button type="button" className="btn btn--primary" onClick={resetRun}>
              {t('startJourney')}
            </button>
          </div>
        ) : null}
        {phase === 'over' ? (
          <div className="game__overlay game__overlay--end">
            <Gatito mood="proud" size={72} />
            <p className="game__overlay-title">{t('journeyComplete')}</p>
            <p className="game__overlay-score">{tf('points', { n: score })}</p>
            <p className="game__overlay-body">{t(endLineKey(score, high))}</p>
            <button type="button" className="btn btn--primary" onClick={resetRun}>
              {t('playAgain')}
            </button>
          </div>
        ) : null}
      </div>

      <p className="game__hint">{t('gameHint')}</p>
    </section>
  )
}

function spawnEntity(s: {
  width: number
  groundY: number
  entities: Entity[]
  score: number
}) {
  const roll = Math.random()
  const x = s.width + 30 + Math.random() * 40
  if (roll < 0.38) {
    s.entities.push({
      kind: 'yarn',
      x,
      y: s.groundY - 40 - Math.random() * 70,
      r: 12,
    })
  } else if (roll < 0.58) {
    s.entities.push({
      kind: 'treat',
      x,
      y: s.groundY - 30 - Math.random() * 50,
      r: 10,
    })
  } else {
    const h = 28 + Math.random() * 26
    s.entities.push({
      kind: 'obstacle',
      x,
      y: s.groundY,
      w: 22 + Math.random() * 16,
      h,
    })
  }
}

function dist(ax: number, ay: number, bx: number, by: number) {
  const dx = ax - bx
  const dy = ay - by
  return Math.hypot(dx, dy)
}

function circleRect(
  cx: number,
  cy: number,
  r: number,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
) {
  const nearestX = Math.max(rx, Math.min(cx, rx + rw))
  const nearestY = Math.max(ry, Math.min(cy, ry + rh))
  return dist(cx, cy, nearestX, nearestY) < r
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  s: {
    width: number
    height: number
    groundY: number
    scroll: number
    playerY: number
    entities: Entity[]
    biomeIndex: number
    phase: Phase
    invuln: number
  },
  asiaLabel: string,
) {
  const biome = BIOMES[s.biomeIndex]
  const g = ctx.createLinearGradient(0, 0, 0, s.height)
  g.addColorStop(0, biome.sky[0])
  g.addColorStop(1, biome.sky[1])
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s.width, s.height)

  // soft distant shapes
  ctx.fillStyle = 'rgba(255,255,255,0.08)'
  for (let i = 0; i < 5; i++) {
    const bx = ((i * 90 - (s.scroll * 0.2) % 90) + s.width) % (s.width + 90) - 40
    ctx.beginPath()
    ctx.ellipse(bx, s.groundY - 90 - (i % 3) * 12, 40, 28, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  if (biome.id === 'forest') {
    ctx.fillStyle = 'rgba(20,40,20,0.35)'
    for (let i = 0; i < 8; i++) {
      const tx = ((i * 70 - (s.scroll * 0.35) % 70) + s.width) % (s.width + 70) - 20
      ctx.beginPath()
      ctx.moveTo(tx, s.groundY)
      ctx.lineTo(tx + 18, s.groundY - 70 - (i % 4) * 10)
      ctx.lineTo(tx + 36, s.groundY)
      ctx.fill()
    }
  }

  if (biome.id === 'shanghai') {
    ctx.fillStyle = 'rgba(0,0,0,0.22)'
    for (let i = 0; i < 6; i++) {
      const bx = ((i * 80 - (s.scroll * 0.3) % 80) + s.width) % (s.width + 80) - 10
      const bh = 50 + (i % 4) * 22
      ctx.fillRect(bx, s.groundY - bh, 28 + (i % 3) * 8, bh)
    }
  }

  // ground
  ctx.fillStyle = biome.ground
  ctx.fillRect(0, s.groundY, s.width, s.height - s.groundY)
  ctx.fillStyle = 'rgba(255,255,255,0.12)'
  ctx.fillRect(0, s.groundY, s.width, 4)

  // dashed path
  ctx.strokeStyle = 'rgba(255,248,242,0.25)'
  ctx.setLineDash([10, 14])
  ctx.lineWidth = 2
  ctx.beginPath()
  const dashOffset = -(s.scroll * 0.5) % 24
  ctx.moveTo(dashOffset, s.groundY + 18)
  ctx.lineTo(s.width + 20, s.groundY + 18)
  ctx.stroke()
  ctx.setLineDash([])

  for (const e of s.entities) {
    if (e.kind === 'yarn') drawYarn(ctx, e.x, e.y, e.r)
    else if (e.kind === 'treat') drawTreat(ctx, e.x, e.y, e.r)
    else if (e.kind === 'asia') drawAsia(ctx, e.x, e.y, asiaLabel)
    else drawObstacle(ctx, e.x, e.y, e.w, e.h, biome.accent)
  }

  const px = s.width * 0.22
  const flash = s.invuln > 0 && Math.floor(s.invuln * 10) % 2 === 0
  if (!flash) drawGatitoSprite(ctx, px, s.playerY)

  if (s.phase === 'ready') {
    ctx.fillStyle = 'rgba(28,26,23,0.15)'
    ctx.fillRect(0, 0, s.width, s.height)
  }
}

function drawGatitoSprite(ctx: CanvasRenderingContext2D, x: number, groundY: number) {
  const y = groundY - 36
  // white body
  ctx.fillStyle = '#F7F4F0'
  ctx.strokeStyle = '#C9C0B6'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.ellipse(x, y + 10, 16, 13, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // ginger back patch
  ctx.fillStyle = '#D4843A'
  ctx.beginPath()
  ctx.ellipse(x - 8, y + 4, 7, 6, -0.4, 0, Math.PI * 2)
  ctx.fill()
  // head
  ctx.fillStyle = '#F7F4F0'
  ctx.beginPath()
  ctx.ellipse(x + 2, y - 10, 14, 14, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  // ginger cap
  ctx.fillStyle = '#D4843A'
  ctx.beginPath()
  ctx.ellipse(x + 2, y - 18, 13, 8, 0, Math.PI, 0)
  ctx.fill()
  // ears
  ctx.beginPath()
  ctx.moveTo(x - 10, y - 16)
  ctx.lineTo(x - 16, y - 30)
  ctx.lineTo(x - 2, y - 18)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(x + 14, y - 16)
  ctx.lineTo(x + 20, y - 30)
  ctx.lineTo(x + 6, y - 18)
  ctx.fill()
  // eyes
  ctx.fillStyle = '#8BB83E'
  ctx.beginPath()
  ctx.ellipse(x - 2, y - 10, 2.4, 2.8, 0, 0, Math.PI * 2)
  ctx.ellipse(x + 8, y - 10, 2.4, 2.8, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#2A281F'
  ctx.beginPath()
  ctx.ellipse(x - 2, y - 10, 1, 2, 0, 0, Math.PI * 2)
  ctx.ellipse(x + 8, y - 10, 1, 2, 0, 0, Math.PI * 2)
  ctx.fill()
  // collar
  ctx.strokeStyle = '#C23A2B'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.arc(x + 2, y + 2, 10, 0.15, Math.PI - 0.15)
  ctx.stroke()
  // tail
  ctx.strokeStyle = '#D4843A'
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x - 14, y + 12)
  ctx.quadraticCurveTo(x - 34, y + 4, x - 30, y - 10)
  ctx.stroke()
}

function drawAsia(ctx: CanvasRenderingContext2D, x: number, groundY: number, label: string) {
  const y = groundY - 28
  ctx.fillStyle = '#5A534A'
  ctx.beginPath()
  ctx.ellipse(x, y + 6, 14, 11, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(x + 2, y - 8, 11, 11, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#E8A05A'
  ctx.beginPath()
  ctx.ellipse(x - 2, y - 8, 3, 2.5, 0, 0, Math.PI * 2)
  ctx.ellipse(x + 6, y - 8, 3, 2.5, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255,248,242,0.85)'
  ctx.font = '11px sans-serif'
  ctx.fillText(label, x - 14, y - 22)
}

function drawYarn(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.fillStyle = '#C23A2B'
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,248,242,0.55)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(x, y, r * 0.55, 0.2, Math.PI + 0.4)
  ctx.stroke()
}

function drawTreat(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.fillStyle = '#C5A46E'
  ctx.beginPath()
  ctx.ellipse(x, y, r * 1.1, r * 0.75, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#8A7340'
  ctx.beginPath()
  ctx.arc(x - 3, y - 1, 1.5, 0, Math.PI * 2)
  ctx.arc(x + 3, y + 1, 1.5, 0, Math.PI * 2)
  ctx.fill()
}

function drawObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  w: number,
  h: number,
  accent: string,
) {
  ctx.fillStyle = accent
  ctx.fillRect(x, groundY - h, w, h)
  ctx.fillStyle = 'rgba(28,26,23,0.2)'
  ctx.fillRect(x, groundY - h, w, 6)
}
