import { Gatito } from './Gatito'
import { FujiSilhouette, InkBrushDivider, SakuraPetals, SeigaihaBg, ToriiMark } from './JapaneseMotifs'

type WelcomeProps = {
  onEnter: () => void
}

export function Welcome({ onEnter }: WelcomeProps) {
  return (
    <section className="welcome" aria-label="Welcome">
      <SeigaihaBg className="welcome__seigaiha" />
      <SakuraPetals />
      <div className="welcome__wash" aria-hidden="true" />
      <FujiSilhouette className="welcome__fuji" />

      <div className="welcome__seal" aria-hidden="true">
        <span>安</span>
      </div>
      <div className="welcome__torii" aria-hidden="true">
        <ToriiMark />
      </div>

      <div className="welcome__content">
        <p className="welcome__from">
          <span lang="ja">アンディより</span>
          <span>From Andy, with love</span>
        </p>
        <h1 className="welcome__title">
          Hola,
          <span>Palömchen</span>
        </h1>
        <p className="welcome__lede">
          This is your little daily creative space — a prompt, a note from me, and a place to
          doodle. Everything stays on your phone. Gatito is already waiting.
        </p>

        <div className="welcome__mascot">
          <Gatito mood="wave" size={128} />
        </div>

        <button type="button" className="btn btn--primary welcome__cta" onClick={onEnter}>
          <span lang="ja" className="btn__jp">
            入る
          </span>
          Enter your studio
        </button>
      </div>

      <InkBrushDivider className="welcome__brush" />
    </section>
  )
}
