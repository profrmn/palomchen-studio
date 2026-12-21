import { useLanguage } from '../i18n'
import type { UiKey } from '../i18n'

export type TabId = 'today' | 'draw' | 'gallery' | 'letters' | 'story' | 'play'

type NavProps = {
  active: TabId
  onChange: (tab: TabId) => void
}

const tabs: { id: TabId; labelKey: UiKey; jp: string }[] = [
  { id: 'today', labelKey: 'tabToday', jp: '今日' },
  { id: 'draw', labelKey: 'tabDraw', jp: '描く' },
  { id: 'gallery', labelKey: 'tabArt', jp: '画廊' },
  { id: 'letters', labelKey: 'tabLetters', jp: '手紙' },
  { id: 'story', labelKey: 'tabStory', jp: '物語' },
  { id: 'play', labelKey: 'tabPlay', jp: '遊び' },
]

export function Nav({ active, onChange }: NavProps) {
  const { t } = useLanguage()

  return (
    <nav className="nav" aria-label={t('navAria')}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`nav__tab ${active === tab.id ? 'is-active' : ''}`}
          onClick={() => onChange(tab.id)}
          aria-current={active === tab.id ? 'page' : undefined}
        >
          <span className="nav__jp" lang="ja">
            {tab.jp}
          </span>
          <span className="nav__en">{t(tab.labelKey)}</span>
        </button>
      ))}
    </nav>
  )
}
