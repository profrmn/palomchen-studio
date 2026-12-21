import { useLanguage } from '../i18n'
import { Gatito } from './Gatito'
import { LanguageToggle } from './LanguageToggle'
import { FujiSilhouette, InkBrushDivider, SakuraPetals, SeigaihaBg, ToriiMark } from './JapaneseMotifs'

type WelcomeProps = {
  onEnter: () => void
}

export function Welcome({ onEnter }: WelcomeProps) {
  const { t } = useLanguage()

  return (
    <section className="welcome" aria-label={t('welcomeAria')}>
      <SeigaihaBg className="welcome__seigaiha" />
      <SakuraPetals />
      <div className="welcome__wash" aria-hidden="true" />
      <FujiSilhouette className="welcome__fuji" />

      <LanguageToggle className="lang-toggle--welcome" />

      <div className="welcome__seal" aria-hidden="true">
        <span>安</span>
      </div>
      <div className="welcome__torii" aria-hidden="true">
        <ToriiMark />
      </div>

      <div className="welcome__content">
        <p className="welcome__from">
          <span lang="ja">アンディより</span>
          <span>{t('welcomeFrom')}</span>
        </p>
        <h1 className="welcome__title">
          Hola,
          <span>Palömchen</span>
        </h1>
        <p className="welcome__lede">{t('welcomeLede')}</p>

        <div className="welcome__mascot">
          <Gatito mood="wave" size={128} />
        </div>

        <button type="button" className="btn btn--primary welcome__cta" onClick={onEnter}>
          <span lang="ja" className="btn__jp">
            入る
          </span>
          {t('welcomeCta')}
        </button>
      </div>

      <InkBrushDivider className="welcome__brush" />
    </section>
  )
}
