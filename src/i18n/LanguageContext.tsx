import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { UiKey } from './ui'
import { t as translate, tf as translateFormat } from './ui'
import type { Lang, LocalizedString } from './types'
import { dateLocale, pick } from './types'

const STORAGE_KEY = 'palomchen-studio-lang'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (key: UiKey) => string
  tf: (key: UiKey, vars: Record<string, string | number>) => string
  lx: (value: LocalizedString) => string
  dateLocale: string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLang(): Lang {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'es' || raw === 'en') return raw
  } catch {
    /* ignore */
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'es' : 'en')
  }, [lang, setLang])

  useEffect(() => {
    document.documentElement.lang = lang === 'es' ? 'es' : 'en'
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: (key) => translate(lang, key),
      tf: (key, vars) => translateFormat(lang, key, vars),
      lx: (value) => pick(lang, value),
      dateLocale: dateLocale(lang),
    }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
