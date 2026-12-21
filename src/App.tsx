import { useCallback, useEffect, useMemo, useState } from 'react'
import { DrawCanvas } from './components/DrawCanvas'
import { Gallery } from './components/Gallery'
import { Game } from './components/Game'
import { LanguageToggle } from './components/LanguageToggle'
import { Letters } from './components/Letters'
import { Nav, type TabId } from './components/Nav'
import { Storybook } from './components/Storybook'
import { Today } from './components/Today'
import { SakuraPetals, SeigaihaBg } from './components/JapaneseMotifs'
import { Welcome } from './components/Welcome'
import { useLanguage } from './i18n'
import { getDailyContent } from './lib/daily'
import {
  deleteDrawing,
  getAllDrawings,
  getDrawing,
  saveDrawing,
  type DrawingRecord,
} from './lib/db'
import { getDailyGreeting } from './lib/greetings'
import { computeStreak } from './lib/streak'

const WELCOME_KEY = 'palomchen-studio-welcome-seen'

export default function App() {
  const { lang } = useLanguage()
  const [now, setNow] = useState(() => new Date())
  const daily = useMemo(() => getDailyContent(now, lang), [now, lang])
  const greeting = useMemo(() => getDailyGreeting(now), [now])
  const [tab, setTab] = useState<TabId>('today')
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return localStorage.getItem(WELCOME_KEY) !== '1'
    } catch {
      return true
    }
  })
  const [drawings, setDrawings] = useState<DrawingRecord[]>([])
  const [urls, setUrls] = useState<Record<string, string>>({})
  const [todayUrl, setTodayUrl] = useState<string | null>(null)
  const [gatitoMood, setGatitoMood] = useState<'idle' | 'wave' | 'proud' | 'sleep'>('idle')

  useEffect(() => {
    const tick = () => setNow(new Date())
    const id = window.setInterval(tick, 60_000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])

  const streak = useMemo(
    () => computeStreak(drawings.map((d) => d.dateKey)),
    [drawings],
  )

  const revokeAll = (map: Record<string, string>) => {
    Object.values(map).forEach((url) => URL.revokeObjectURL(url))
  }

  const refresh = useCallback(async () => {
    const all = await getAllDrawings()
    setDrawings(all)

    setUrls((prev) => {
      revokeAll(prev)
      const next: Record<string, string> = {}
      for (const d of all) {
        next[d.dateKey] = URL.createObjectURL(d.imageBlob)
      }
      return next
    })

    const today = await getDrawing(daily.dateKey)
    setTodayUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return today ? URL.createObjectURL(today.imageBlob) : null
    })
  }, [daily.dateKey])

  useEffect(() => {
    void refresh()
    return () => {
      setUrls((prev) => {
        revokeAll(prev)
        return {}
      })
      setTodayUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return null
      })
    }
  }, [refresh])

  const celebrate = () => {
    setGatitoMood('wave')
    window.setTimeout(() => setGatitoMood('proud'), 900)
    window.setTimeout(() => setGatitoMood('idle'), 2600)
  }

  const handleEnter = () => {
    try {
      localStorage.setItem(WELCOME_KEY, '1')
    } catch {
      /* ignore */
    }
    setShowWelcome(false)
    setGatitoMood('wave')
    window.setTimeout(() => setGatitoMood('idle'), 1800)
  }

  const handleSave = async (blob: Blob) => {
    // Persist English snapshots for offline fallback; gallery re-resolves by date + lang.
    const enDaily = getDailyContent(now, 'en')
    await saveDrawing({
      dateKey: daily.dateKey,
      promptText: enDaily.prompt.text,
      promptHint: enDaily.prompt.hint,
      note: enDaily.note,
      imageBlob: blob,
    })
    await refresh()
    celebrate()
  }

  const handleDelete = async (dateKey: string) => {
    await deleteDrawing(dateKey)
    await refresh()
  }

  if (showWelcome) {
    return <Welcome onEnter={handleEnter} />
  }

  return (
    <div className="app-shell">
      <SeigaihaBg className="app-seigaiha" />
      <SakuraPetals />
      <LanguageToggle className="lang-toggle--app" />
      <main className="app-main">
        {tab === 'today' ? (
          <Today
            daily={daily}
            greeting={greeting}
            streak={streak}
            hasDrawing={Boolean(todayUrl)}
            onDraw={() => setTab('draw')}
            onLetters={() => setTab('letters')}
            gatitoMood={gatitoMood}
          />
        ) : null}
        {tab === 'letters' ? <Letters /> : null}
        {tab === 'draw' ? (
          <DrawCanvas
            daily={daily}
            existingUrl={todayUrl}
            onSaved={handleSave}
            gatitoMood={gatitoMood}
          />
        ) : null}
        {tab === 'gallery' ? (
          <Gallery
            drawings={drawings}
            urls={urls}
            streak={streak}
            onDelete={handleDelete}
          />
        ) : null}
        {tab === 'story' ? <Storybook /> : null}
        {tab === 'play' ? <Game /> : null}
      </main>
      <Nav active={tab} onChange={setTab} />
    </div>
  )
}
