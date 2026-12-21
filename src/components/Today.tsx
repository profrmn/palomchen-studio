import type { DailyContent } from '../lib/daily'
import { formatDisplayDate } from '../lib/daily'
import type { Greeting } from '../lib/greetings'
import { Gatito } from './Gatito'
import { InkBrushDivider } from './JapaneseMotifs'

type TodayProps = {
  daily: DailyContent
  greeting: Greeting
  streak: number
  hasDrawing: boolean
  onDraw: () => void
  gatitoMood: 'idle' | 'wave' | 'proud' | 'sleep'
}

export function Today({
  daily,
  greeting,
  streak,
  hasDrawing,
  onDraw,
  gatitoMood,
}: TodayProps) {
  return (
    <section className="today">
      <header className="today__header">
        <div>
          <p className="eyebrow">
            <span lang="ja">パロムヘン</span> · Studio
          </p>
          <p className="today__greeting">{greeting.text}</p>
          <h1 className="today__heading">
            <span className="heading-jp" lang="ja">
              今日
            </span>
            Today’s page
          </h1>
          <p className="today__date">{formatDisplayDate()}</p>
        </div>
        <div className="streak" title="Drawing streak">
          <span className="streak__count">{streak}</span>
          <span className="streak__label">
            <span lang="ja">連続</span> day streak
          </span>
        </div>
      </header>

      <InkBrushDivider className="section-brush" />

      <article className="note-card ema-card">
        <div className="note-card__seal" aria-hidden="true">
          安
        </div>
        <p className="note-card__label">
          <span lang="ja">手紙</span> · A note from Andy
        </p>
        <p className="note-card__body">{daily.note}</p>
      </article>

      <article className="prompt-card ema-card">
        <p className="prompt-card__label">
          <span lang="ja">お題</span> · Drawing prompt
        </p>
        <h2 className="prompt-card__text">{daily.prompt.text}</h2>
        {daily.prompt.hint ? <p className="prompt-card__hint">{daily.prompt.hint}</p> : null}
      </article>

      <div className="today__footer">
        <Gatito mood={gatitoMood} size={88} />
        <div className="today__actions">
          <button type="button" className="btn btn--primary" onClick={onDraw}>
            {hasDrawing ? 'Open today’s drawing' : 'Start doodling'}
          </button>
          <p className="today__status">
            {hasDrawing ? 'Saved on this device' : 'Waiting for your first lines'}
          </p>
        </div>
      </div>
    </section>
  )
}
