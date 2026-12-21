export type Lang = 'en' | 'es'

export type LocalizedString = {
  en: string
  es: string
}

export function pick(lang: Lang, value: LocalizedString): string {
  return value[lang]
}

export function dateLocale(lang: Lang): string {
  return lang === 'es' ? 'es-ES' : 'en-GB'
}
