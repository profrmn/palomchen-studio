import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { STORY_PAGES } from '../data/story'
import { useLanguage } from '../i18n'
import { resolveStoryImage } from '../lib/storyImages'
import { InkBrushDivider } from './JapaneseMotifs'

const STORAGE_KEY = 'palomchen-studio-story-page'

function readSavedPage(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return 0
    const n = Number.parseInt(raw, 10)
    if (!Number.isFinite(n)) return 0
    return Math.min(Math.max(0, n), STORY_PAGES.length - 1)
  } catch {
    return 0
  }
}

export function Storybook() {
  const { lx, t, tf } = useLanguage()
  const [page, setPage] = useState(readSavedPage)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imageReady, setImageReady] = useState(false)
  const [turnDir, setTurnDir] = useState<'next' | 'prev' | null>(null)
  const touchStartX = useRef<number | null>(null)
  const animating = useRef(false)

  const current = STORY_PAGES[page]
  const title = lx(current.title)
  const body = lx(current.body)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(page))
    } catch {
      /* ignore */
    }
  }, [page])

  useEffect(() => {
    let cancelled = false
    setImageReady(false)
    setImageUrl(null)
    void resolveStoryImage(current.image).then((url) => {
      if (!cancelled) setImageUrl(url)
    })
    return () => {
      cancelled = true
    }
  }, [current.image])

  const goTo = useCallback(
    (next: number, dir: 'next' | 'prev') => {
      if (animating.current) return
      const clamped = Math.min(Math.max(0, next), STORY_PAGES.length - 1)
      if (clamped === page) return
      animating.current = true
      setTurnDir(dir)
      window.setTimeout(() => {
        setPage(clamped)
        setTurnDir(null)
        animating.current = false
      }, 280)
    },
    [page],
  )

  const next = () => goTo(page + 1, 'next')
  const prev = () => goTo(page - 1, 'prev')

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStartX.current
    touchStartX.current = null
    if (start == null) return
    const end = e.changedTouches[0]?.clientX
    if (end == null) return
    const delta = end - start
    if (Math.abs(delta) < 48) return
    if (delta < 0) next()
    else prev()
  }

  return (
    <section className="story">
      <header className="story__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">絵本</span> · {t('pictureBook')}
          </p>
          <h1 className="story__heading">
            <span className="heading-jp" lang="ja">
              物語
            </span>
            {t('storyHeading')}
          </h1>
          <p className="story__progress">
            {tf('pageOf', { n: page + 1, total: STORY_PAGES.length })}
          </p>
        </div>
      </header>

      <InkBrushDivider className="section-brush" />

      <div
        className={`story__stage ${turnDir ? `story__stage--turn-${turnDir}` : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <figure className="story__figure">
          {imageUrl ? (
            <img
              key={imageUrl}
              className={`story__art ${imageReady ? 'is-ready' : ''}`}
              src={imageUrl}
              alt=""
              onLoad={() => setImageReady(true)}
              onError={() => {
                setImageUrl(null)
                setImageReady(false)
              }}
            />
          ) : (
            <div className="story__placeholder" aria-hidden="true">
              <span className="story__placeholder-jp" lang="ja">
                {current.titleJp}
              </span>
              <span className="story__placeholder-en">{title}</span>
              <span className="story__placeholder-hint">{t('illustrationSoon')}</span>
            </div>
          )}
          <figcaption className="story__caption">
            <span lang="ja">{current.titleJp}</span>
            <span aria-hidden="true"> · </span>
            {title}
          </figcaption>
        </figure>

        <div className="story__controls">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={prev}
            disabled={page === 0}
            aria-label={t('previousPage')}
          >
            {t('back')}
          </button>
          <div className="story__dots" role="tablist" aria-label={t('pages')}>
            {STORY_PAGES.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === page}
                aria-label={tf('pageN', { n: i + 1 })}
                className={`story__dot ${i === page ? 'is-active' : ''}`}
                onClick={() => goTo(i, i > page ? 'next' : 'prev')}
              />
            ))}
          </div>
          <button
            type="button"
            className="btn btn--primary"
            onClick={next}
            disabled={page === STORY_PAGES.length - 1}
            aria-label={t('nextPage')}
          >
            {t('next')}
          </button>
        </div>

        <article className="story__text ema-card">
          <p className="story__body">{body}</p>
        </article>
      </div>

      <p className="story__hint">{t('swipeHint')}</p>
    </section>
  )
}
