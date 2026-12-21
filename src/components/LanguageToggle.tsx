import { useLanguage } from '../i18n'

type LanguageToggleProps = {
  className?: string
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      className={`lang-toggle ${className}`.trim()}
      role="group"
      aria-label={t('langToggleAria')}
    >
      <button
        type="button"
        className={`lang-toggle__btn ${lang === 'en' ? 'is-active' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        {t('langEn')}
      </button>
      <span className="lang-toggle__sep" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        className={`lang-toggle__btn ${lang === 'es' ? 'is-active' : ''}`}
        aria-pressed={lang === 'es'}
        onClick={() => setLang('es')}
      >
        {t('langEs')}
      </button>
    </div>
  )
}
