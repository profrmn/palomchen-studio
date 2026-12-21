import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { DailyContent } from '../lib/daily'
import { Gatito } from './Gatito'

const PALETTE = [
  '#1C1A17', // sumi ink
  '#C23A2B', // shu vermilion
  '#5F7A4F', // matcha
  '#C5A46E', // gold
  '#2F4A6E', // ai-iro indigo
  '#E8A8B0', // sakura
  '#F7F3EA', // washi highlight
]

const BRUSH_SIZES = [3, 6, 12, 22]

type DrawCanvasProps = {
  daily: DailyContent
  existingUrl?: string | null
  onSaved: (blob: Blob) => Promise<void>
  gatitoMood: 'idle' | 'wave' | 'proud' | 'sleep'
}

type Point = { x: number; y: number }

export function DrawCanvas({ daily, existingUrl, onSaved, gatitoMood }: DrawCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const historyRef = useRef<ImageData[]>([])
  const drawingRef = useRef(false)
  const lastPointRef = useRef<Point | null>(null)

  const [color, setColor] = useState(PALETTE[0])
  const [size, setSize] = useState(BRUSH_SIZES[1])
  const [eraser, setEraser] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const resizeCanvas = () => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const prev = canvas.toDataURL()
    const rect = container.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(280, Math.floor(rect.width))
    const h = Math.max(220, Math.floor(Math.min(rect.width * 0.88, window.innerHeight * 0.34)))

    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = '#F7F3EA'
    ctx.fillRect(0, 0, w, h)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    if (prev && prev !== 'data:,') {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, w, h)
        pushHistory()
      }
      img.src = prev
    } else {
      pushHistory()
    }
  }

  const pushHistory = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    try {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height)
      historyRef.current.push(snap)
      if (historyRef.current.length > 40) historyRef.current.shift()
    } catch {
      /* ignore security errors */
    }
  }

  useEffect(() => {
    resizeCanvas()
    const onResize = () => resizeCanvas()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!existingUrl) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const img = new Image()
    img.onload = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.fillStyle = '#F7F3EA'
      ctx.fillRect(0, 0, w, h)
      ctx.drawImage(img, 0, 0, w, h)
      historyRef.current = []
      pushHistory()
    }
    img.src = existingUrl
  }, [existingUrl])

  const getPoint = (event: ReactPointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const paint = (from: Point, to: Point) => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    ctx.globalCompositeOperation = eraser ? 'destination-out' : 'source-over'
    ctx.strokeStyle = eraser ? 'rgba(0,0,0,1)' : color
    ctx.lineWidth = size
    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x, to.y)
    ctx.stroke()
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    drawingRef.current = true
    lastPointRef.current = getPoint(event)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return
    const next = getPoint(event)
    paint(lastPointRef.current, next)
    lastPointRef.current = next
  }

  const endStroke = () => {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastPointRef.current = null
    pushHistory()
  }

  const undo = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || historyRef.current.length < 2) return
    historyRef.current.pop()
    const prev = historyRef.current[historyRef.current.length - 1]
    ctx.putImageData(prev, 0, 0)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#F7F3EA'
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight)
    pushHistory()
  }

  const canvasToBlob = (): Promise<Blob> =>
    new Promise((resolve, reject) => {
      const canvas = canvasRef.current
      if (!canvas) {
        reject(new Error('No canvas'))
        return
      }
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob)
          else reject(new Error('Could not export'))
        },
        'image/png',
        0.92,
      )
    })

  const handleSave = async () => {
    setBusy(true)
    setMessage(null)
    try {
      const blob = await canvasToBlob()
      await onSaved(blob)
      setMessage('Saved on this device — Gatito is proud.')
    } catch {
      setMessage('Could not save. Try again?')
    } finally {
      setBusy(false)
    }
  }

  const handleDownload = async () => {
    try {
      const blob = await canvasToBlob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `palomchen-${daily.dateKey}.png`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setMessage('Download failed.')
    }
  }

  const handleFile = async (file: File | null) => {
    if (!file) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = '#F7F3EA'
      ctx.fillRect(0, 0, w, h)
      const scale = Math.min(w / img.width, h / img.height)
      const dw = img.width * scale
      const dh = img.height * scale
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
      URL.revokeObjectURL(url)
      pushHistory()
      setMessage('Photo placed on the page — doodle over it or save.')
    }
    img.src = url
  }

  return (
    <section className="draw">
      <header className="draw__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">アトリエ</span> · Studio
          </p>
          <h1 className="draw__title">
            <span className="heading-jp" lang="ja">
              描く
            </span>
            Draw today’s prompt
          </h1>
          <p className="draw__prompt">{daily.prompt.text}</p>
          {daily.prompt.hint ? <p className="prompt-card__hint">{daily.prompt.hint}</p> : null}
        </div>
        <Gatito mood={gatitoMood} size={72} />
      </header>

      <div className="toolbar" role="toolbar" aria-label="Drawing tools">
        <div className="toolbar__group" aria-label="Colors">
          {PALETTE.map((swatch) => (
            <button
              key={swatch}
              type="button"
              className={`swatch ${!eraser && color === swatch ? 'is-active' : ''}`}
              style={{ background: swatch }}
              aria-label={`Color ${swatch}`}
              onClick={() => {
                setColor(swatch)
                setEraser(false)
              }}
            />
          ))}
        </div>

        <div className="toolbar__group" aria-label="Brush size">
          {BRUSH_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              className={`size-btn ${size === s && !eraser ? 'is-active' : ''}`}
              onClick={() => {
                setSize(s)
                setEraser(false)
              }}
              aria-label={`Brush size ${s}`}
            >
              <span style={{ width: s, height: s }} />
            </button>
          ))}
        </div>

        <div className="toolbar__group toolbar__group--actions">
          <button
            type="button"
            className={`tool-btn ${eraser ? 'is-active' : ''}`}
            onClick={() => setEraser((v) => !v)}
          >
            Eraser
          </button>
          <button type="button" className="tool-btn" onClick={undo}>
            Undo
          </button>
          <button type="button" className="tool-btn" onClick={clearCanvas}>
            Clear
          </button>
        </div>
      </div>

      <div className="draw__canvas-wrap" ref={containerRef}>
        <canvas
          ref={canvasRef}
          className="draw__canvas"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={endStroke}
        />
      </div>

      <div className="draw__actions">
        <label className="btn btn--ghost file-btn">
          Photo / upload
          <input
            type="file"
            accept="image/*"
            capture="environment"
            hidden
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
        </label>
        <button type="button" className="btn btn--ghost" onClick={handleDownload}>
          Download
        </button>
        <button type="button" className="btn btn--primary" disabled={busy} onClick={handleSave}>
          {busy ? 'Saving…' : 'Save drawing'}
        </button>
      </div>

      {message ? <p className="draw__message">{message}</p> : null}
    </section>
  )
}
