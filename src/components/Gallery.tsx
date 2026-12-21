import { useMemo, useState } from 'react'
import type { DrawingRecord } from '../lib/db'
import { formatDisplayDate, parseDateKey } from '../lib/daily'
import { Gatito } from './Gatito'

type GalleryProps = {
  drawings: DrawingRecord[]
  urls: Record<string, string>
  streak: number
  onDelete: (dateKey: string) => void
}

export function Gallery({ drawings, urls, streak, onDelete }: GalleryProps) {
  const [selected, setSelected] = useState<string | null>(null)

  const selectedDrawing = useMemo(
    () => drawings.find((d) => d.dateKey === selected) ?? null,
    [drawings, selected],
  )

  if (drawings.length === 0) {
    return (
      <section className="gallery gallery--empty">
        <Gatito mood="sleep" size={110} />
        <h1>
          <span className="heading-jp" lang="ja">
            画廊
          </span>
          Your gallery is waiting
        </h1>
        <p>Save a doodle or photo for today’s prompt and it will appear here by date — only on this device.</p>
      </section>
    )
  }

  return (
    <section className="gallery">
      <header className="gallery__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">大切に</span> · Kept close
          </p>
          <h1>
            <span className="heading-jp" lang="ja">
              画廊
            </span>
            Doodle gallery
          </h1>
          <p className="gallery__meta">
            {drawings.length} saved · {streak}-day streak
          </p>
        </div>
      </header>

      <div className="gallery__grid">
        {drawings.map((drawing) => (
          <button
            key={drawing.dateKey}
            type="button"
            className="gallery__tile"
            onClick={() => setSelected(drawing.dateKey)}
          >
            {urls[drawing.dateKey] ? (
              <img src={urls[drawing.dateKey]} alt={`Drawing for ${drawing.dateKey}`} />
            ) : (
              <div className="gallery__placeholder" />
            )}
            <span className="gallery__date">
              {formatDisplayDate(parseDateKey(drawing.dateKey))}
            </span>
          </button>
        ))}
      </div>

      {selectedDrawing ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Drawing detail">
          <div className="lightbox__panel">
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              Close
            </button>
            {urls[selectedDrawing.dateKey] ? (
              <img
                className="lightbox__image"
                src={urls[selectedDrawing.dateKey]}
                alt={selectedDrawing.promptText}
              />
            ) : null}
            <p className="lightbox__date">
              {formatDisplayDate(parseDateKey(selectedDrawing.dateKey))}
            </p>
            <h2 className="lightbox__prompt">{selectedDrawing.promptText}</h2>
            {selectedDrawing.promptHint ? (
              <p className="prompt-card__hint">{selectedDrawing.promptHint}</p>
            ) : null}
            <p className="lightbox__note">{selectedDrawing.note}</p>
            <div className="lightbox__actions">
              {urls[selectedDrawing.dateKey] ? (
                <a
                  className="btn btn--ghost"
                  href={urls[selectedDrawing.dateKey]}
                  download={`palomchen-${selectedDrawing.dateKey}.png`}
                >
                  Download
                </a>
              ) : null}
              <button
                type="button"
                className="btn btn--danger"
                onClick={() => {
                  onDelete(selectedDrawing.dateKey)
                  setSelected(null)
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
