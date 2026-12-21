import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  envelopes,
  envelopesForMood,
  getMood,
  isEnvelopeUnlocked,
  type Envelope,
  type MoodId,
} from '../data/letters'
import { useLanguage } from '../i18n'
import { toDateKey } from '../lib/daily'
import {
  markLetterOpened,
  readOpenedLetterIds,
} from '../lib/lettersState'
import { InkBrushDivider } from './JapaneseMotifs'

type MoodFilter = MoodId | 'all'

export function Letters() {
  const { t, lx, tf } = useLanguage()
  const todayKey = toDateKey()
  const [moodFilter, setMoodFilter] = useState<MoodFilter>('all')
  const [openedIds, setOpenedIds] = useState<Set<string>>(readOpenedLetterIds)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [unsealing, setUnsealing] = useState(false)
  const [sheetVisible, setSheetVisible] = useState(false)

  const visible = useMemo(
    () => envelopesForMood(moodFilter),
    [moodFilter],
  )

  const openedCount = useMemo(() => {
    let n = 0
    for (const e of envelopes) {
      if (openedIds.has(e.id)) n += 1
    }
    return n
  }, [openedIds])

  const active = activeId ? envelopes.find((e) => e.id === activeId) ?? null : null
  const activeMood = active ? getMood(active.moodId) : null

  const openEnvelope = useCallback(
    (envelope: Envelope) => {
      if (!isEnvelopeUnlocked(envelope, todayKey)) return
      setActiveId(envelope.id)
      setUnsealing(true)
      setSheetVisible(false)
      setOpenedIds((prev) => markLetterOpened(envelope.id, prev))

      const reduceMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      window.setTimeout(
        () => {
          setUnsealing(false)
          setSheetVisible(true)
        },
        reduceMotion ? 40 : 520,
      )
    },
    [todayKey],
  )

  const closeLetter = useCallback(() => {
    setSheetVisible(false)
    setUnsealing(false)
    setActiveId(null)
  }, [])

  useEffect(() => {
    if (!activeId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLetter()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [activeId, closeLetter])

  const pickRandom = () => {
    const pool = visible.filter((e) => isEnvelopeUnlocked(e, todayKey))
    if (pool.length === 0) return
    const sealed = pool.filter((e) => !openedIds.has(e.id))
    const choices = sealed.length > 0 ? sealed : pool
    const pick = choices[Math.floor(Math.random() * choices.length)]
    openEnvelope(pick)
  }

  return (
    <section className="letters">
      <header className="letters__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">手紙</span> · {t('lettersEyebrow')}
          </p>
          <h1 className="letters__heading">
            <span className="heading-jp" lang="ja">
              開封
            </span>
            {t('lettersHeading')}
          </h1>
          <p className="letters__lede">{t('lettersLede')}</p>
          <p className="letters__counter" aria-live="polite">
            {tf('lettersOpened', { opened: openedCount, total: envelopes.length })}
          </p>
        </div>
      </header>

      <InkBrushDivider className="section-brush" />

      <div className="letters__toolbar" role="toolbar" aria-label={t('lettersMoodFilter')}>
        <div className="letters__filters">
          <button
            type="button"
            className={`letters__chip ${moodFilter === 'all' ? 'is-active' : ''}`}
            aria-pressed={moodFilter === 'all'}
            onClick={() => setMoodFilter('all')}
          >
            {t('lettersMoodAll')}
          </button>
          {(['cozy', 'creative', 'happy', 'dreaming'] as MoodId[]).map((id) => {
            const mood = getMood(id)
            return (
              <button
                key={id}
                type="button"
                className={`letters__chip letters__chip--${mood.accent} ${moodFilter === id ? 'is-active' : ''}`}
                aria-pressed={moodFilter === id}
                onClick={() => setMoodFilter(id)}
              >
                {lx(mood.badge)}
              </button>
            )
          })}
        </div>
        <button type="button" className="btn btn--ghost letters__pick" onClick={pickRandom}>
          <span className="btn__jp" lang="ja">
            抽
          </span>
          {t('lettersPickOne')}
        </button>
      </div>

      {moodFilter !== 'all' ? (
        <p className="letters__cluster-label">
          <span className="letters__cluster-seal" aria-hidden="true">
            {getMood(moodFilter).seal}
          </span>
          {lx(getMood(moodFilter).name)}
        </p>
      ) : null}

      <ul className="letters__grid">
        {visible.map((envelope, index) => {
          const mood = getMood(envelope.moodId)
          const opened = openedIds.has(envelope.id)
          const unlocked = isEnvelopeUnlocked(envelope, todayKey)
          return (
            <li key={envelope.id} style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
              <button
                type="button"
                className={[
                  'envelope',
                  `envelope--${mood.accent}`,
                  opened ? 'is-opened' : 'is-sealed',
                  !unlocked ? 'is-locked' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => openEnvelope(envelope)}
                disabled={!unlocked}
                aria-label={
                  unlocked
                    ? `${t('lettersOpenWhen')} ${lx(envelope.when)}`
                    : t('lettersLocked')
                }
              >
                <span className="envelope__flap" aria-hidden="true" />
                <span className="envelope__body">
                  <span className={`envelope__badge envelope__badge--${mood.accent}`}>
                    {lx(mood.badge)}
                  </span>
                  <span className="envelope__prompt">
                    <span className="envelope__open-when">{t('lettersOpenWhen')}</span>
                    <span className="envelope__when">{lx(envelope.when)}</span>
                  </span>
                  <span className="envelope__meta">
                    {opened ? t('lettersOpenedSeal') : unlocked ? t('lettersSealed') : t('lettersLocked')}
                  </span>
                </span>
                <span
                  className={`envelope__wax ${opened ? 'envelope__wax--kept' : ''}`}
                  aria-hidden="true"
                >
                  {opened ? '開' : mood.seal}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {active && activeMood
        ? createPortal(
            <div
              className={`letter-modal ${unsealing ? 'is-unsealing' : ''} ${sheetVisible ? 'is-open' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="letter-modal-title"
            >
              <button
                type="button"
                className="letter-modal__backdrop"
                aria-label={t('close')}
                onClick={closeLetter}
              />
              <div className={`letter-sheet letter-sheet--${activeMood.accent}`}>
                {unsealing ? (
                  <div className="letter-sheet__unseal" aria-hidden="true">
                    <div className="letter-sheet__envelope-ghost">
                      <span className="letter-sheet__wax-burst">{activeMood.seal}</span>
                    </div>
                    <p className="letter-sheet__unseal-label">{t('lettersUnsealing')}</p>
                  </div>
                ) : null}

                {sheetVisible ? (
                  <div className="letter-sheet__inner">
                    <div className="letter-sheet__scroll">
                      <p className="letter-sheet__label">
                        <span lang="ja">手紙</span> · {lx(activeMood.name)}
                      </p>
                      <h2 id="letter-modal-title" className="letter-sheet__title">
                        {lx(active.title)}
                      </h2>
                      <p className="letter-sheet__when">
                        {t('lettersOpenWhen')} {lx(active.when)}
                      </p>
                      <div className="letter-sheet__body">{lx(active.body)}</div>
                      <p className="letter-sheet__sign">{lx(active.signOff)}</p>
                      <div className="letter-sheet__paw" aria-hidden="true">
                        <span className="letter-sheet__paw-stamp">ฅ</span>
                        <span className="letter-sheet__paw-caption">Gatito</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary letter-sheet__close"
                      onClick={closeLetter}
                    >
                      {t('lettersKeepClose')}
                    </button>
                  </div>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  )
}
