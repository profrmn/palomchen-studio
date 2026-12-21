export type DayPart = 'morning' | 'afternoon' | 'evening' | 'night'

export type Greeting = {
  text: string
  language: string
  dayPart: DayPart
}

const GREETINGS: Record<DayPart, Greeting[]> = {
  morning: [
    { text: 'Buenos días, Palömchen', language: 'Spanish', dayPart: 'morning' },
    { text: 'Guten Morgen, Palömchen', language: 'German', dayPart: 'morning' },
    { text: 'Ohayō, Palömchen', language: 'Japanese', dayPart: 'morning' },
    { text: "Zǎo'ān, Palömchen", language: 'Chinese', dayPart: 'morning' },
    { text: 'Buenos días, mi amor', language: 'Spanish', dayPart: 'morning' },
    { text: 'Guten Morgen, mein Herz', language: 'German', dayPart: 'morning' },
    { text: 'Ohayō gozaimasu', language: 'Japanese', dayPart: 'morning' },
    { text: 'Zǎoshang hǎo', language: 'Chinese', dayPart: 'morning' },
  ],
  afternoon: [
    { text: 'Buenas tardes, Palömchen', language: 'Spanish', dayPart: 'afternoon' },
    { text: 'Guten Tag, Palömchen', language: 'German', dayPart: 'afternoon' },
    { text: 'Konnichiwa, Palömchen', language: 'Japanese', dayPart: 'afternoon' },
    { text: 'Nǐ hǎo, Palömchen', language: 'Chinese', dayPart: 'afternoon' },
    { text: 'Hola, cariño', language: 'Spanish', dayPart: 'afternoon' },
    { text: 'Hallo, mein Schatz', language: 'German', dayPart: 'afternoon' },
    { text: 'Konnichiwa', language: 'Japanese', dayPart: 'afternoon' },
    { text: 'Xiàwǔ hǎo', language: 'Chinese', dayPart: 'afternoon' },
  ],
  evening: [
    { text: 'Buenas noches, Palömchen', language: 'Spanish', dayPart: 'evening' },
    { text: 'Guten Abend, Palömchen', language: 'German', dayPart: 'evening' },
    { text: 'Konbanwa, Palömchen', language: 'Japanese', dayPart: 'evening' },
    { text: "Wǎnshàng hǎo, Palömchen", language: 'Chinese', dayPart: 'evening' },
    { text: 'Buenas tardes, mi vida', language: 'Spanish', dayPart: 'evening' },
    { text: 'Guten Abend, Liebling', language: 'German', dayPart: 'evening' },
    { text: 'Konbanwa', language: 'Japanese', dayPart: 'evening' },
    { text: 'Wǎnshang hǎo', language: 'Chinese', dayPart: 'evening' },
  ],
  night: [
    { text: 'Buenas noches, mi amor', language: 'Spanish', dayPart: 'night' },
    { text: 'Gute Nacht, Palömchen', language: 'German', dayPart: 'night' },
    { text: 'Oyasumi, Palömchen', language: 'Japanese', dayPart: 'night' },
    { text: "Wǎn'ān, Palömchen", language: 'Chinese', dayPart: 'night' },
    { text: 'Que duermas bien', language: 'Spanish', dayPart: 'night' },
    { text: 'Schlaf schön', language: 'German', dayPart: 'night' },
    { text: 'Oyasuminasai', language: 'Japanese', dayPart: 'night' },
    { text: "Wǎn'ān", language: 'Chinese', dayPart: 'night' },
  ],
}

export function getDayPart(date: Date = new Date()): DayPart {
  const hour = date.getHours()
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  if (hour < 21) return 'evening'
  return 'night'
}

/** Stable within the same calendar day + day-part; changes as the day unfolds. */
export function getDailyGreeting(date: Date = new Date()): Greeting {
  const part = getDayPart(date)
  const list = GREETINGS[part]
  const daySeed =
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  const index = (daySeed + part.length * 17) % list.length
  return list[index]
}
