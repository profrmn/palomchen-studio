import { useMemo, useState } from 'react'
import type { DrawingRecord } from '../lib/db'
import { formatDisplayDate, getDailyContent, parseDateKey } from '../lib/daily'
import { useLanguage } from '../i18n'
import { Gatito } from './Gatito'

type GalleryProps = {
  drawings: DrawingRecord[]
  urls: Record<string, string>
  streak: number
  onDelete: (dateKey: string) => void
}

export function Gallery({ drawings, urls, streak, onDelete }: GalleryProps) {
  const { lang, t, tf } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)

  const selectedDrawing = useMemo(
    () => drawings.find((d) => d.dateKey === selected) ?? null,
    [drawings, selected],
  )

  const selectedContent = useMemo(() => {
    if (!selectedDrawing) return null
    return getDailyContent(parseDateKey(selectedDrawing.dateKey), lang)
  }, [selectedDrawing, lang])

  if (drawings.length === 0) {
    return (
      <section className="gallery gallery--empty">
        <Gatito mood="sleep" size={110} />
        <h1>
          <span className="heading-jp" lang="ja">
            画廊
          </span>
          {t('galleryWaiting')}
        </h1>
        <p>{t('galleryEmptyBody')}</p>
      </section>
    )
  }

  return (
    <section className="gallery">
      <header className="gallery__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">大切に</span> · {t('galleryKeptClose')}
          </p>
          <h1>
            <span className="heading-jp" lang="ja">
              画廊
            </span>
            {t('galleryHeading')}
          </h1>
          <p className="gallery__meta">
            {lang === 'es'
              ? `${drawings.length} ${drawings.length === 1 ? t('gallerySavedOne') : t('gallerySavedMany')} · ${tf(
                  streak === 1 ? 'galleryStreakOne' : 'galleryStreakMany',
                  { streak },
                )}`
              : tf('galleryMeta', { count: drawings.length, streak })}
          </p>
        </div>
      </header>

      <div className="gallery__grid">
        {drawings.map((drawing) => {
          const dateLabel = formatDisplayDate(parseDateKey(drawing.dateKey), lang)
          return (
            <button
              key={drawing.dateKey}
              type="button"
              className="gallery__tile"
              onClick={() => setSelected(drawing.dateKey)}
            >
              {urls[drawing.dateKey] ? (
                <img
                  src={urls[drawing.dateKey]}
                  alt={tf('drawingFor', { date: dateLabel })}
                />
              ) : (
                <div className="gallery__placeholder" />
              )}
              <span className="gallery__date">{dateLabel}</span>
            </button>
          )
        })}
      </div>

      {selectedDrawing && selectedContent ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t('drawingDetail')}>
          <div className="lightbox__panel">
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelected(null)}
              aria-label={t('close')}
            >
              {t('close')}
            </button>
            {urls[selectedDrawing.dateKey] ? (
              <img
                className="lightbox__image"
                src={urls[selectedDrawing.dateKey]}
                alt={selectedContent.prompt.text}
              />
            ) : null}
            <p className="lightbox__date">
              {formatDisplayDate(parseDateKey(selectedDrawing.dateKey), lang)}
            </p>
            <h2 className="lightbox__prompt">{selectedContent.prompt.text}</h2>
            {selectedContent.prompt.hint ? (
              <p className="prompt-card__hint">{selectedContent.prompt.hint}</p>
            ) : null}
            <p className="lightbox__note">{selectedContent.note}</p>
            <div className="lightbox__actions">
              {urls[selectedDrawing.dateKey] ? (
                <a
                  className="btn btn--ghost"
                  href={urls[selectedDrawing.dateKey]}
                  download={`palomchen-${selectedDrawing.dateKey}.png`}
                >
                  {t('download')}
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
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
