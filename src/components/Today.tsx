import type { DailyContent } from '../lib/daily'
import { formatDisplayDate } from '../lib/daily'
import type { Greeting } from '../lib/greetings'
import { useLanguage } from '../i18n'
import { Gatito } from './Gatito'
import { InkBrushDivider } from './JapaneseMotifs'

type TodayProps = {
  daily: DailyContent
  greeting: Greeting
  streak: number
  hasDrawing: boolean
  onDraw: () => void
  onLetters: () => void
  gatitoMood: 'idle' | 'wave' | 'proud' | 'sleep'
}

export function Today({
  daily,
  greeting,
  streak,
  hasDrawing,
  onDraw,
  onLetters,
  gatitoMood,
}: TodayProps) {
  const { lang, t } = useLanguage()

  return (
    <section className="today">
      <header className="today__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">パロムヘン</span> · {t('todayStudio')}
          </p>
          <p className="today__greeting">{greeting.text}</p>
          <h1 className="today__heading">
            <span className="heading-jp" lang="ja">
              今日
            </span>
            {t('todayHeading')}
          </h1>
          <p className="today__date">{formatDisplayDate(undefined, lang)}</p>
        </div>
        <div className="streak" title={t('streakTitle')}>
          <span className="streak__count">{streak}</span>
          <span className="streak__label">
            <span lang="ja">連続</span> {streak === 1 ? t('dayStreakOne') : t('dayStreak')}
          </span>
        </div>
      </header>

      <InkBrushDivider className="section-brush" />

      <article className="note-card ema-card">
        <div className="note-card__seal" aria-hidden="true">
          安
        </div>
        <p className="note-card__label">
          <span lang="ja">手紙</span> · {t('noteFromAndy')}
        </p>
        <p className="note-card__body">{daily.note}</p>
      </article>

      <button type="button" className="open-when-teaser ema-card" onClick={onLetters}>
        <span className="open-when-teaser__wax" aria-hidden="true">
          封
        </span>
        <span className="open-when-teaser__label">
          <span lang="ja">開封</span> · {t('openWhenTeaserLabel')}
        </span>
        <span className="open-when-teaser__body">{t('openWhenTeaserBody')}</span>
        <span className="open-when-teaser__cta">{t('openWhenTeaserCta')} →</span>
      </button>

      <article className="prompt-card ema-card">
        <p className="prompt-card__label">
          <span lang="ja">お題</span> · {t('drawingPrompt')}
        </p>
        <h2 className="prompt-card__text">{daily.prompt.text}</h2>
        {daily.prompt.hint ? <p className="prompt-card__hint">{daily.prompt.hint}</p> : null}
      </article>

      <div className="today__footer">
        <Gatito mood={gatitoMood} size={88} />
        <div className="today__actions">
          <button type="button" className="btn btn--primary" onClick={onDraw}>
            {hasDrawing ? t('openTodaysDrawing') : t('startDoodling')}
          </button>
          <p className="today__status">
            {hasDrawing ? t('savedOnDevice') : t('waitingFirstLines')}
          </p>
        </div>
      </div>
    </section>
  )
}
