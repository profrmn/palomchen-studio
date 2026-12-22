import type { LocalizedString } from '../i18n/types'

export type PosterId =
  | '01-shanghai-french-concession'
  | '02-shanghai-yu-garden'
  | '03-shanghai-bund'
  | '04-shanghai-night-market'
  | '05-kyoto-autumn'
  | '06-tokyo-ramen'
  | '07-kamakura-sea'
  | '08-mt-fuji-spring'

export type TravelPoster = {
  id: PosterId
  /** Filename under public/posters/ */
  file: string
  /** Cumulative lifetime lines needed to unlock */
  linesRequired: number
  title: LocalizedString
  caption: LocalizedString
  city: LocalizedString
}

/**
 * Gatito travel posters — Shanghai → Japan journey order.
 * Unlocks at staggered cumulative line-clear milestones.
 */
export const TRAVEL_POSTERS: TravelPoster[] = [
  {
    id: '01-shanghai-french-concession',
    file: '01-shanghai-french-concession.jpg',
    linesRequired: 2,
    title: {
      en: 'Shanghai · French Concession',
      es: 'Shanghái · Concesión Francesa',
    },
    city: { en: 'Shanghai', es: 'Shanghái' },
    caption: {
      en: 'Plane trees and quiet lanes — Gatito’s first postcard from home abroad.',
      es: 'Plátanos y callejones tranquilos — la primera postal de Gatito lejos de casa.',
    },
  },
  {
    id: '02-shanghai-yu-garden',
    file: '02-shanghai-yu-garden.jpg',
    linesRequired: 5,
    title: {
      en: 'Shanghai · Yu Garden',
      es: 'Shanghái · Jardín Yuyuan',
    },
    city: { en: 'Shanghai', es: 'Shanghái' },
    caption: {
      en: 'Zigzag bridges and tea steam — a garden folded into the city.',
      es: 'Puentes en zigzag y vapor de té — un jardín doblado en la ciudad.',
    },
  },
  {
    id: '03-shanghai-bund',
    file: '03-shanghai-bund.jpg',
    linesRequired: 9,
    title: {
      en: 'Shanghai · The Bund',
      es: 'Shanghái · El Bund',
    },
    city: { en: 'Shanghai', es: 'Shanghái' },
    caption: {
      en: 'River lights and skyline glow — evening walks along the Huangpu.',
      es: 'Luces del río y cielo encendido — paseos nocturnos junto al Huangpu.',
    },
  },
  {
    id: '04-shanghai-night-market',
    file: '04-shanghai-night-market.jpg',
    linesRequired: 14,
    title: {
      en: 'Shanghai · Night Market',
      es: 'Shanghái · Mercado Nocturno',
    },
    city: { en: 'Shanghai', es: 'Shanghái' },
    caption: {
      en: 'Lanterns, skewers, and laughter — midnight snacks for curious paws.',
      es: 'Farolillos, pinchos y risas — merienda de medianoche para patitas curiosas.',
    },
  },
  {
    id: '05-kyoto-autumn',
    file: '05-kyoto-autumn.jpg',
    linesRequired: 20,
    title: {
      en: 'Kyoto · Autumn Temple',
      es: 'Kioto · Templo de Otoño',
    },
    city: { en: 'Kyoto', es: 'Kioto' },
    caption: {
      en: 'Maple red and temple quiet — autumn soft enough to nap in.',
      es: 'Arces rojos y silencio de templo — un otoño suave para echarse la siesta.',
    },
  },
  {
    id: '06-tokyo-ramen',
    file: '06-tokyo-ramen.jpg',
    linesRequired: 27,
    title: {
      en: 'Tokyo · Rainy Ramen Alley',
      es: 'Tokio · Callejón de Ramen',
    },
    city: { en: 'Tokyo', es: 'Tokio' },
    caption: {
      en: 'Steam, rain, and broth — a tiny alley that smells like comfort.',
      es: 'Vapor, lluvia y caldo — un callejón diminuto que huele a consuelo.',
    },
  },
  {
    id: '07-kamakura-sea',
    file: '07-kamakura-sea.jpg',
    linesRequired: 35,
    title: {
      en: 'Kamakura · Sea Crossing',
      es: 'Kamakura · Cruce junto al Mar',
    },
    city: { en: 'Kamakura', es: 'Kamakura' },
    caption: {
      en: 'Salt air and train tracks — crossing toward the blue horizon.',
      es: 'Aire salado y vías del tren — cruzando hacia el horizonte azul.',
    },
  },
  {
    id: '08-mt-fuji-spring',
    file: '08-mt-fuji-spring.jpg',
    linesRequired: 45,
    title: {
      en: 'Mt. Fuji · Spring Konbini',
      es: 'Monte Fuji · Primavera',
    },
    city: { en: 'Mt. Fuji', es: 'Monte Fuji' },
    caption: {
      en: 'Cherry petals and a quiet konbini — Fuji watching over spring.',
      es: 'Pétalos de cerezo y un konbini tranquilo — el Fuji cuidando la primavera.',
    },
  },
]

export function posterSrc(file: string): string {
  return `${import.meta.env.BASE_URL}posters/${file}`
}

export function postersUnlockedByLines(totalLines: number): PosterId[] {
  return TRAVEL_POSTERS.filter((p) => totalLines >= p.linesRequired).map((p) => p.id)
}

export function nextPoster(totalLines: number): TravelPoster | null {
  return TRAVEL_POSTERS.find((p) => totalLines < p.linesRequired) ?? null
}

export function getPoster(id: PosterId): TravelPoster | undefined {
  return TRAVEL_POSTERS.find((p) => p.id === id)
}
