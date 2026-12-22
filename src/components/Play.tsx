import { useState } from 'react'
import { useLanguage } from '../i18n'
import { Game } from './Game'
import { GatitoBlocks } from './GatitoBlocks'

const PLAY_GAME_KEY = 'palomchen-studio-play-game'

type PlayGame = 'blocks' | 'journey'

function readPlayGame(): PlayGame {
  try {
    const raw = localStorage.getItem(PLAY_GAME_KEY)
    if (raw === 'journey' || raw === 'blocks') return raw
  } catch {
    /* ignore */
  }
  return 'blocks'
}

function savePlayGame(game: PlayGame) {
  try {
    localStorage.setItem(PLAY_GAME_KEY, game)
  } catch {
    /* ignore */
  }
}

export function Play() {
  const { t } = useLanguage()
  const [game, setGame] = useState<PlayGame>(() => readPlayGame())

  const select = (next: PlayGame) => {
    setGame(next)
    savePlayGame(next)
  }

  return (
    <div className="play">
      <div className="play__switcher" role="tablist" aria-label={t('playSwitchAria')}>
        <button
          type="button"
          role="tab"
          id="play-tab-blocks"
          aria-selected={game === 'blocks'}
          className={`play__tab ${game === 'blocks' ? 'is-active' : ''}`}
          onClick={() => select('blocks')}
        >
          <span className="play__tab-jp" lang="ja">
            {t('playBlocksTabJp')}
          </span>
          <span className="play__tab-label">{t('playBlocksTab')}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="play-tab-journey"
          aria-selected={game === 'journey'}
          className={`play__tab ${game === 'journey' ? 'is-active' : ''}`}
          onClick={() => select('journey')}
        >
          <span className="play__tab-jp" lang="ja">
            {t('playJourneyTabJp')}
          </span>
          <span className="play__tab-label">{t('playJourneyTab')}</span>
        </button>
      </div>

      <div
        role="tabpanel"
        aria-labelledby={game === 'blocks' ? 'play-tab-blocks' : 'play-tab-journey'}
      >
        {game === 'blocks' ? <GatitoBlocks /> : <Game />}
      </div>
    </div>
  )
}
