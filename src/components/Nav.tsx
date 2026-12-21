export type TabId = 'today' | 'draw' | 'gallery' | 'story' | 'play'

type NavProps = {
  active: TabId
  onChange: (tab: TabId) => void
}

const tabs: { id: TabId; label: string; jp: string }[] = [
  { id: 'today', label: 'Today', jp: '今日' },
  { id: 'draw', label: 'Draw', jp: '描く' },
  { id: 'gallery', label: 'Art', jp: '画廊' },
  { id: 'story', label: 'Story', jp: '物語' },
  { id: 'play', label: 'Play', jp: '遊び' },
]

export function Nav({ active, onChange }: NavProps) {
  return (
    <nav className="nav" aria-label="Main">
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
          <span className="nav__en">{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
