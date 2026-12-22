import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  getPoster,
  posterSrc,
  TRAVEL_POSTERS,
  type PosterId,
  type TravelPoster,
} from '../data/posters'
import { useLanguage } from '../i18n'
import { savePosterImage } from '../lib/savePoster'

type AlbumProps = {
  open: boolean
  unlockedIds: PosterId[]
  onClose: () => void
  /** Optionally open directly into a poster */
  initialPosterId?: PosterId | null
}

export function PosterAlbum({
  open,
  unlockedIds,
  onClose,
  initialPosterId = null,
}: AlbumProps) {
  const { t, lx, tf } = useLanguage()
  const unlocked = new Set(unlockedIds)
  const [viewerId, setViewerId] = useState<PosterId | null>(initialPosterId)

  useEffect(() => {
    if (open) setViewerId(initialPosterId)
  }, [open, initialPosterId])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (viewerId) setViewerId(null)
        else onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, viewerId, onClose])

  if (!open) return null

  const viewer = viewerId ? getPoster(viewerId) : null

  return createPortal(
    <div className="poster-album-modal" role="dialog" aria-modal="true" aria-labelledby="poster-album-title">
      <button
        type="button"
        className="poster-album-modal__backdrop"
        aria-label={t('close')}
        onClick={() => {
          if (viewerId) setViewerId(null)
          else onClose()
        }}
      />
      <div className="poster-album-sheet">
        <header className="poster-album-sheet__header">
          <div>
            <p className="eyebrow">
              <span lang="ja">切手</span> · {t('blocksEyebrow')}
            </p>
            <h2 id="poster-album-title" className="poster-album-sheet__title">
              {t('blocksAlbumTitle')}
            </h2>
            <p className="poster-album-sheet__lede">{t('blocksAlbumLede')}</p>
          </div>
          <button type="button" className="btn btn--ghost poster-album-sheet__close" onClick={onClose}>
            {t('close')}
          </button>
        </header>

        <ul className="poster-album-grid">
          {TRAVEL_POSTERS.map((poster) => {
            const isUnlocked = unlocked.has(poster.id)
            return (
              <li key={poster.id}>
                <button
                  type="button"
                  className={`poster-card ${isUnlocked ? 'is-unlocked' : 'is-locked'}`}
                  onClick={() => {
                    if (isUnlocked) setViewerId(poster.id)
                  }}
                  disabled={!isUnlocked}
                  aria-label={
                    isUnlocked
                      ? lx(poster.title)
                      : `${t('blocksAlbumMystery')} — ${tf('blocksAlbumLocked', { n: poster.linesRequired })}`
                  }
                >
                  {isUnlocked ? (
                    <img
                      className="poster-card__img"
                      src={posterSrc(poster.file)}
                      alt={lx(poster.title)}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="poster-card__mystery" aria-hidden="true">
                      <span className="poster-card__hanko">未</span>
                      <span className="poster-card__city">{lx(poster.city)}</span>
                      <span className="poster-card__lock">
                        {tf('blocksAlbumLocked', { n: poster.linesRequired })}
                      </span>
                    </div>
                  )}
                  <span className="poster-card__caption">{lx(poster.title)}</span>
                </button>
              </li>
            )
          })}
        </ul>

        {viewer ? (
          <PosterViewer
            poster={viewer}
            onClose={() => setViewerId(null)}
          />
        ) : null}
      </div>
    </div>,
    document.body,
  )
}

type ViewerProps = {
  poster: TravelPoster
  onClose: () => void
  celebrate?: boolean
  onKeepPlaying?: () => void
}

export function PosterViewer({
  poster,
  onClose,
  celebrate = false,
  onKeepPlaying,
}: ViewerProps) {
  const { t, lx } = useLanguage()
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const save = useCallback(async () => {
    setBusy(true)
    setMsg(null)
    try {
      const result = await savePosterImage(posterSrc(poster.file), poster.file)
      if (result === 'downloaded') setMsg(t('blocksPosterSaved'))
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        /* user cancelled */
      } else {
        setMsg(t('msgDownloadFailed'))
      }
    } finally {
      setBusy(false)
    }
  }, [poster.file, t])

  return createPortal(
    <div
      className={`poster-viewer ${celebrate ? 'poster-viewer--celebrate' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-viewer-title"
    >
      <button
        type="button"
        className="poster-viewer__backdrop"
        aria-label={t('blocksViewerClose')}
        onClick={onKeepPlaying ?? onClose}
      />
      <div className="poster-viewer__panel">
        {celebrate ? (
          <p className="poster-viewer__badge">
            <span className="poster-viewer__hanko" aria-hidden="true">
              新
            </span>
            {t('blocksUnlocked')}
          </p>
        ) : null}
        <div className="poster-viewer__frame">
          <img
            className="poster-viewer__img"
            src={posterSrc(poster.file)}
            alt={lx(poster.title)}
            decoding="async"
          />
          {celebrate ? (
            <span className="poster-viewer__stamp" aria-hidden="true">
              {t('blocksHanko')}
            </span>
          ) : null}
        </div>
        <h2 id="poster-viewer-title" className="poster-viewer__title">
          {lx(poster.title)}
        </h2>
        <p className="poster-viewer__caption">{lx(poster.caption)}</p>
        {msg ? <p className="poster-viewer__msg" role="status">{msg}</p> : null}
        <div className="poster-viewer__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => void save()}
            disabled={busy}
          >
            <span className="btn__jp" lang="ja">
              保存
            </span>
            {busy ? t('blocksSavingPoster') : t('blocksSavePoster')}
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onKeepPlaying ?? onClose}
          >
            {celebrate ? t('blocksKeepPlaying') : t('close')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

type UnlockModalProps = {
  posterId: PosterId
  onDismiss: () => void
}

export function PosterUnlockModal({ posterId, onDismiss }: UnlockModalProps) {
  const poster = getPoster(posterId)
  if (!poster) return null
  return (
    <PosterViewer
      poster={poster}
      celebrate
      onClose={onDismiss}
      onKeepPlaying={onDismiss}
    />
  )
}
