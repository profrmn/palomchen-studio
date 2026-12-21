import type { LocalizedString } from '../i18n/types'

/**
 * “Open When…” sealed envelopes — positive moods only.
 *
 * Optional `unlockDate` (ISO YYYY-MM-DD) locks a letter until that local calendar day.
 * Leave it unset so the envelope can be opened anytime.
 */

export type MoodId = 'cozy' | 'creative' | 'happy' | 'dreaming'

export type MoodCluster = {
  id: MoodId
  name: LocalizedString
  /** Short washi-badge label */
  badge: LocalizedString
  /** Accent hint for CSS (matcha / sakura / gold / ai) */
  accent: 'matcha' | 'sakura' | 'gold' | 'ai'
  seal: string
}

export type Envelope = {
  id: string
  moodId: MoodId
  /** Shown on the sealed face: “Open when…” */
  when: LocalizedString
  /** Letter title inside */
  title: LocalizedString
  /** Full warm letter body (paragraphs separated by blank lines) */
  body: LocalizedString
  /** Sign-off line */
  signOff: LocalizedString
  /** Optional personal date lock — omit for always-openable */
  unlockDate?: string
}

export const moodClusters: MoodCluster[] = [
  {
    id: 'cozy',
    name: { en: 'Cozy & Peaceful', es: 'Acogedor y tranquilo' },
    badge: { en: 'Cozy', es: 'Acogedor' },
    accent: 'matcha',
    seal: '安',
  },
  {
    id: 'creative',
    name: { en: 'Creative & Inspired', es: 'Creativa e inspirada' },
    badge: { en: 'Creative', es: 'Creativa' },
    accent: 'sakura',
    seal: '創',
  },
  {
    id: 'happy',
    name: { en: 'Happy & Playful', es: 'Feliz y juguetona' },
    badge: { en: 'Playful', es: 'Juguetona' },
    accent: 'gold',
    seal: '喜',
  },
  {
    id: 'dreaming',
    name: { en: 'Dreaming & Adventurous', es: 'Soñadora y aventurera' },
    badge: { en: 'Dreaming', es: 'Soñadora' },
    accent: 'ai',
    seal: '夢',
  },
]

export const envelopes: Envelope[] = [
  // ——— Cozy & Peaceful ———
  {
    id: 'cozy-gatito',
    moodId: 'cozy',
    when: {
      en: 'you’re curled up with Gatito',
      es: 'estés acurrucada con Gatito',
    },
    title: {
      en: 'The softest sofa in the world',
      es: 'El sofá más blando del mundo',
    },
    body: {
      en: `Hi, mi amor —

If Gatito has claimed your lap (or your ribs, or that one exact corner of the blanket), consider this letter stamped with official cat approval.

I love the version of you that slows down: socks, warm light, one hand in his fur, nowhere else to be. That quiet is not empty — it’s full of us.

Stay there a little longer. I’ll keep the world outside the door for a minute.`,
      es: `Hola, mi amor —

Si Gatito ha reclamado tu regazo (o tus costillas, o esa esquina exacta de la manta), considera esta carta sellada con la aprobación oficial del gato.

Me encanta la versión de ti que se para: calcetines, luz cálida, una mano en su pelo, sin ningún otro sitio al que ir. Esa quietud no está vacía — está llena de nosotros.

Quédate un ratito más. Yo voy a dejar el mundo fuera de la puerta un minuto.`,
    },
    signOff: {
      en: 'With all the soft things — Andy (+ Gatito’s paw)',
      es: 'Con todas las cosas blanditas — Andy (+ la patita de Gatito)',
    },
  },
  {
    id: 'cozy-morning',
    moodId: 'cozy',
    when: {
      en: 'it’s a slow morning with warm tea or coffee',
      es: 'sea una mañana lenta con té o café calentito',
    },
    title: {
      en: 'Steam and soft light',
      es: 'Vapor y luz suave',
    },
    body: {
      en: `Buenos días, Palömchen —

I hope the mug is warm against your palms and the day hasn’t asked anything of you yet. Those mornings — half dream, half café — are some of my favorite frames of you.

Sip slowly. Let the first thought be kind. If Gatito is supervising from the counter, salute the supervisor.

I’m already proud of whatever gentle thing you do next.`,
      es: `Buenos días, Palömchen —

Espero que la taza esté caliente entre tus manos y que el día aún no te haya pedido nada. Esas mañanas — mitad sueño, mitad café — son algunos de mis fotogramas favoritos de ti.

Bebe despacio. Que el primer pensamiento sea amable. Si Gatito vigila desde la encimera, saluda al supervisor.

Ya estoy orgulloso de lo que hagas después, con ternura.`,
    },
    signOff: {
      en: 'Yours, with cinnamon energy — Andy',
      es: 'Tuyo, con energía de canela — Andy',
    },
  },
  {
    id: 'cozy-afternoon',
    moodId: 'cozy',
    when: {
      en: 'a quiet golden afternoon finds you',
      es: 'te encuentre una tarde dorada y callada',
    },
    title: {
      en: 'Gold on the wall',
      es: 'Oro en la pared',
    },
    body: {
      en: `Mi cielo —

There’s a particular afternoon light that makes everything look like a painting — the chair, the floorboards, even Gatito’s whiskers. If you’re in that light right now, I’m smiling at you from somewhere else in the same day.

You don’t have to be productive in the gold. You can just be held by it. Let your shoulders drop. Let the hour be enough.

I’m holding this hour with you.`,
      es: `Mi cielo —

Hay una luz de tarde concreta que convierte todo en un cuadro: la silla, el suelo, hasta los bigotes de Gatito. Si estás en esa luz ahora mismo, te sonrío desde otro sitio del mismo día.

No tienes que ser productiva en el oro. Puedes simplemente dejarte abrazar por él. Baja los hombros. Que la hora baste.

Estoy sosteniendo esta hora contigo.`,
    },
    signOff: {
      en: 'Always — Andy',
      es: 'Siempre — Andy',
    },
  },
  {
    id: 'cozy-blanket',
    moodId: 'cozy',
    when: {
      en: 'you want the world to feel like a blanket',
      es: 'quieras que el mundo se sienta como una manta',
    },
    title: {
      en: 'Blanket weather for the heart',
      es: 'Tiempo de manta para el corazón',
    },
    body: {
      en: `Cariño —

Some days aren’t for conquering. They’re for nesting. Soft socks, a familiar show, the sound of someone (or some cat) breathing nearby.

If you opened this because you needed permission to rest: permission granted, stamped in vermilion, countersigned by Gatito.

I love you in motion and I love you still. Especially still.`,
      es: `Cariño —

Hay días que no son para conquistar. Son para anidar. Calcetines blanditos, una serie conocida, el sonido de alguien (o de algún gato) respirando cerca.

Si abriste esto porque necesitabas permiso para descansar: permiso concedido, sellado en bermellón, refrendado por Gatito.

Te quiero en movimiento y te quiero quieta. Sobre todo quieta.`,
    },
    signOff: {
      en: 'Wrapped around you — Andy',
      es: 'Envolviéndote — Andy',
    },
  },

  // ——— Creative & Inspired ———
  {
    id: 'creative-hands',
    moodId: 'creative',
    when: {
      en: 'your hands want to paint',
      es: 'tus manos quieran pintar',
    },
    title: {
      en: 'For the itch in your fingers',
      es: 'Para esa cosquilla en los dedos',
    },
    body: {
      en: `Artist of my heart —

That restlessness in your hands is a gift arriving. Don’t wait for the “perfect” subject. Start with a color you like. A curve. A tiny Gatito ear. The page will meet you halfway.

I made this studio so your creativity always has a soft place to land. Use it. Mess it up. Make something only you would make.

I’m cheering from the edge of the paper.`,
      es: `Artista de mi corazón —

Esa inquietud en tus manos es un regalo que llega. No esperes al tema “perfecto”. Empieza con un color que te guste. Una curva. Una orejita de Gatito. La página te saldrá a mitad de camino.

Hice este estudio para que tu creatividad tenga siempre un sitio blando donde aterrizar. Úsalo. Ensúcialo. Haz algo que solo tú harías.

Te animo desde el borde del papel.`,
    },
    signOff: {
      en: 'Your biggest fan with paint on his imaginary sleeves — Andy',
      es: 'Tu mayor fan con pintura en las mangas imaginarias — Andy',
    },
  },
  {
    id: 'creative-proud',
    moodId: 'creative',
    when: {
      en: 'you just finished a drawing you’re proud of',
      es: 'hayas terminado un dibujo del que estás orgullosa',
    },
    title: {
      en: 'Look what you made',
      es: 'Mira lo que has hecho',
    },
    body: {
      en: `Palömchen —

Stop. Breathe. Look again.

That pride in your chest is information: you showed up, you chose lines, you finished. I am wildly proud of you — not only of the drawing, but of the courage it took to begin when the page was blank.

Put a little mental gold seal on this one. Gatito would step on it for luck (scientifically proven).

Keep going when you want. Rest when you need. Either way: masterpiece energy.`,
      es: `Palömchen —

Para. Respira. Mira otra vez.

Ese orgullo en el pecho es información: has aparecido, has elegido líneas, has terminado. Estoy enormemente orgulloso de ti — no solo del dibujo, sino del valor que hizo falta para empezar cuando la página estaba en blanco.

Ponle un sello de oro mental a este. Gatito lo pisaría por suerte (científicamente demostrado).

Sigue cuando quieras. Descansa cuando lo necesites. En cualquier caso: energía de obra maestra.`,
    },
    signOff: {
      en: 'Applauding loudly (quietly, so Gatito naps) — Andy',
      es: 'Aplaudiendo fuerte (bajito, para que Gatito sieste) — Andy',
    },
  },
  {
    id: 'creative-spark',
    moodId: 'creative',
    when: {
      en: 'a tiny spark of inspiration hits',
      es: 'te llegue una chispa diminuta de inspiración',
    },
    title: {
      en: 'Catch the spark',
      es: 'Atrapa la chispa',
    },
    body: {
      en: `Mi vida —

Inspiration doesn’t always arrive as lightning. Sometimes it’s a flicker — a color in Sevilla light, a memory of Shanghái steam, a Japan daydream, the way Gatito’s tail draws a question mark.

If you feel that spark now: cup it gently. Write one word. Sketch one shape. You don’t owe the spark a whole masterpiece — just a hello.

I’m always ready to hear what it whispered to you.`,
      es: `Mi vida —

La inspiración no siempre llega como un rayo. A veces es un parpadeo: un color en la luz de Sevilla, un recuerdo del vapor de Shanghái, un sueño de Japón, la forma en que la cola de Gatito dibuja una interrogación.

Si sientes esa chispa ahora: acógela con cuidado. Escribe una palabra. Boceta una forma. No le debes a la chispa una obra entera — solo un hola.

Siempre estoy listo para oír lo que te susurró.`,
    },
    signOff: {
      en: 'Listening — Andy',
      es: 'Escuchando — Andy',
    },
  },
  {
    id: 'creative-desk',
    moodId: 'creative',
    when: {
      en: 'your desk is a beautiful creative mess',
      es: 'tu mesa sea un hermoso caos creativo',
    },
    title: {
      en: 'Beautiful chaos',
      es: 'Caos hermoso',
    },
    body: {
      en: `Amor —

Pencils everywhere. Paper corners. Maybe a brush that Gatito has already investigated. That mess is evidence of a life being made, not a problem to solve.

I love the artist-you: curious, a little chaotic, completely alive. Don’t tidy the magic away too fast.

When you’re ready, save one piece in the gallery so future-you can smile at today’s courage.`,
      es: `Amor —

Lápices por todas partes. Esquinas de papel. Quizá un pincel que Gatito ya ha investigado. Ese lío es prueba de una vida que se está haciendo, no un problema que resolver.

Me encanta la tú-artista: curiosa, un poco caótica, completamente viva. No ordenes la magia demasiado pronto.

Cuando quieras, guarda una pieza en la galería para que la tú del futuro sonría al valor de hoy.`,
    },
    signOff: {
      en: 'In the glorious clutter with you — Andy',
      es: 'En el glorioso desorden contigo — Andy',
    },
  },

  // ——— Happy & Playful ———
  {
    id: 'happy-gatito',
    moodId: 'happy',
    when: {
      en: 'Gatito does something ridiculous',
      es: 'Gatito haga algo ridículo',
    },
    title: {
      en: 'Official ridiculousness report',
      es: 'Informe oficial de ridiculez',
    },
    body: {
      en: `Hello, witness of greatness —

Whatever he just did — the zoomies, the dramatic flop, the judgmental stare at an empty bowl — please know I am laughing with you from afar.

Gatito is our tiny comedian with excellent fur. Asia would have notes. I have only applause.

Thank you for loving our ridiculous boy so completely. He chose the best mama, and so did I.`,
      es: `Hola, testigo de la grandeza —

Lo que sea que acaba de hacer — el zoom, el desplome dramático, la mirada de juicio a un cuenco vacío — sabe que me estoy riendo contigo desde lejos.

Gatito es nuestro cómico diminuto con un pelo excelente. Asia tendría observaciones. Yo solo tengo aplausos.

Gracias por querer a nuestro niño ridículo con tanta plenitud. Él eligió a la mejor mamá, y yo también.`,
    },
    signOff: {
      en: 'Laughing into my sleeve — Andy (Gatito: ฅ^•ﻌ•^ฅ)',
      es: 'Riéndome en la manga — Andy (Gatito: ฅ^•ﻌ•^ฅ)',
    },
  },
  {
    id: 'happy-smile',
    moodId: 'happy',
    when: {
      en: 'you’re smiling for no reason',
      es: 'estés sonriendo sin motivo',
    },
    title: {
      en: 'That unexplained smile',
      es: 'Esa sonrisa sin explicación',
    },
    body: {
      en: `Guapa —

Keep it. Don’t audit the joy. Sometimes happiness arrives without a PowerPoint of reasons, and that is the best kind.

If part of the smile is us — our trips, our jokes, our cats, our ordinary Tuesdays — I’m honored. If it’s just sunshine in your chest: also perfect.

I love your face when it forgets to worry.`,
      es: `Guapa —

Quédatela. No audites la alegría. A veces la felicidad llega sin un PowerPoint de motivos, y esa es la mejor clase.

Si parte de la sonrisa somos nosotros — nuestros viajes, nuestras bromas, nuestros gatos, nuestros martes ordinarios — me siento honrado. Si es solo sol en el pecho: también perfecto.

Me encanta tu cara cuando se olvida de preocuparse.`,
    },
    signOff: {
      en: 'Smiling back — Andy',
      es: 'Sonriéndote de vuelta — Andy',
    },
  },
  {
    id: 'happy-win',
    moodId: 'happy',
    when: {
      en: 'you want to celebrate a little win',
      es: 'quieras celebrar una pequeña victoria',
    },
    title: {
      en: 'Confetti for small victories',
      es: 'Confeti para las victorias pequeñas',
    },
    body: {
      en: `Champion —

Little wins count. Finishing the thing. Saying the kind word. Getting out of bed with style. Drawing one brave line. Surviving Monday with humor.

I’m throwing invisible confetti at you right now. Gatito is batting at it. Asia is pretending not to care (she cares).

Celebrate yourself the way I celebrate you: loudly, fondly, without needing permission.`,
      es: `Campeona —

Las victorias pequeñas cuentan. Terminar la cosa. Decir la palabra amable. Levantarte de la cama con estilo. Dibujar una línea valiente. Sobrevivir al lunes con humor.

Te estoy lanzando confeti invisible ahora mismo. Gatito le da manotazos. Asia finge que le da igual (le importa).

Celébrate como yo te celebro: en alto, con cariño, sin pedir permiso.`,
    },
    signOff: {
      en: 'Your personal parade — Andy',
      es: 'Tu desfile personal — Andy',
    },
  },
  {
    id: 'happy-dance',
    moodId: 'happy',
    when: {
      en: 'you feel like dancing in the kitchen',
      es: 'te apetezca bailar en la cocina',
    },
    title: {
      en: 'Kitchen disco',
      es: 'Discoteca de cocina',
    },
    body: {
      en: `Mi amor —

If the spoon became a microphone and the tiles became a stage: excellent. Dance badly. Dance brilliantly. Spin once for Sevilla, once for Shanghái, once for whatever song is stuck in your head.

I’ll join you in spirit (and later in person). Gatito will supervise from the doorway with maximum judgment and secret delight.

Joy looks good on you. Keep wearing it.`,
      es: `Mi amor —

Si la cuchara se ha convertido en micrófono y las baldosas en escenario: excelente. Baila mal. Baila genial. Da una vuelta por Sevilla, otra por Shanghái, otra por la canción que se te ha quedado en la cabeza.

Me uno en espíritu (y luego en persona). Gatito supervisará desde el umbral con juicio máximo y deleite secreto.

La alegría te sienta bien. Sigue poniéndotela.`,
    },
    signOff: {
      en: 'Two left feet, one full heart — Andy',
      es: 'Dos pies izquierdos, un corazón lleno — Andy',
    },
  },

  // ——— Dreaming & Adventurous ———
  {
    id: 'dream-japan',
    moodId: 'dreaming',
    when: {
      en: 'you’re daydreaming about Japan',
      es: 'estés soñando con Japón',
    },
    title: {
      en: 'Paper lanterns in your mind',
      es: 'Farolillos de papel en tu mente',
    },
    body: {
      en: `Traveler —

I see you wandering soft streets in your imagination — temple quiet, train rhythm, sakura (real or invented), a bowl of something warm. Japan lives in our sketchbooks and in the way this little studio is built for you.

Dream as far as you want. I’ll pack the imaginary suitcase. Gatito will insist on being carry-on.

One day, more stamps. Until then: this page is our ticket.`,
      es: `Viajera —

Te veo paseando por calles suaves en la imaginación: la quietud del templo, el ritmo del tren, sakura (real o inventada), un bol de algo caliente. Japón vive en nuestros cuadernos y en la forma en que este pequeño estudio está hecho para ti.

Sueña tan lejos como quieras. Yo preparo la maleta imaginaria. Gatito insistirá en ir de mano.

Un día, más sellos. Hasta entonces: esta página es nuestro billete.`,
    },
    signOff: {
      en: 'Beside you on every imagined platform — Andy',
      es: 'A tu lado en cada andén imaginado — Andy',
    },
  },
  {
    id: 'dream-shanghai',
    moodId: 'dreaming',
    when: {
      en: 'Shanghái memories float by',
      es: 'pasen flotando recuerdos de Shanghái',
    },
    title: {
      en: 'Neon and noodles',
      es: 'Neón y noodles',
    },
    body: {
      en: `Mi vida —

Shanghái holds a chapter of us — steam, night lights, new languages, Gatito learning the world with you. When those memories float up, let them. They’re not gone; they’re treasure.

I’m grateful for every version of home we’ve built: China, then Europe, always each other.

If nostalgia knocks, open the door and offer it tea. I’ll sit with you both.`,
      es: `Mi vida —

Shanghái guarda un capítulo nuestro: vapor, luces de noche, idiomas nuevos, Gatito aprendiendo el mundo contigo. Cuando esos recuerdos floten, déjalos. No se han ido; son tesoro.

Estoy agradecido por cada versión de casa que hemos construido: China, luego Europa, siempre el uno al otro.

Si llama la nostalgia, ábrele la puerta y ofrécele té. Me siento con las dos.`,
    },
    signOff: {
      en: 'From our shared map — Andy',
      es: 'Desde nuestro mapa compartido — Andy',
    },
  },
  {
    id: 'dream-trip',
    moodId: 'dreaming',
    when: {
      en: 'you’re thinking about our next trip together',
      es: 'pienses en nuestro próximo viaje juntos',
    },
    title: {
      en: 'Suitcases of maybe',
      es: 'Maletas de quizá',
    },
    body: {
      en: `Partner in adventure —

Wherever we’re pointing next — Portugal light again, Alemania forests, Sevilla heat, somewhere new — I’m already packing patience, jokes, and snacks for Gatito’s emotional support team (us).

The best part of any trip isn’t the postcard. It’s looking over and finding you there, choosing the next corner with me.

Dream freely. Say yes to the ridiculous plan. I’ll meet you at the gate.`,
      es: `Compañera de aventura —

Adonde apuntemos después — otra vez la luz de Portugal, bosques de Alemania, el calor de Sevilla, algún sitio nuevo — ya estoy embalando paciencia, bromas y snacks para el equipo de apoyo emocional de Gatito (nosotros).

Lo mejor de cualquier viaje no es la postal. Es mirar a un lado y encontrarte ahí, eligiendo la siguiente esquina conmigo.

Sueña libre. Di que sí al plan ridículo. Te espero en la puerta de embarque.`,
    },
    signOff: {
      en: 'Ticket for two (+ one cat) — Andy',
      es: 'Billete para dos (+ un gato) — Andy',
    },
  },
  {
    id: 'dream-sevilla',
    moodId: 'dreaming',
    when: {
      en: 'you feel that warm Sevilla sunshine',
      es: 'sientas ese sol cálido de Sevilla',
    },
    title: {
      en: 'Andalusian gold',
      es: 'Oro andaluz',
    },
    body: {
      en: `Palömchen of Sevilla —

That sunshine is in your bones — orange blossom, bright plazas, the particular way the afternoon stretches. Even far from home, you carry it. I fall in love with that light every time it shows on your face.

Asia and Gatito know the sound of those streets too, in their own feline way. We all belong to that warmth somehow.

Soak it in. You’re allowed to glow.`,
      es: `Palömchen de Sevilla —

Ese sol está en tus huesos: azahar, plazas claras, la forma concreta en que se alarga la tarde. Aunque estés lejos de casa, lo llevas. Me enamoro de esa luz cada vez que se te nota en la cara.

Asia y Gatito conocen el sonido de esas calles también, a su manera felina. Todos pertenecemos a ese calor de algún modo.

Empápate. Tienes permiso para brillar.`,
    },
    signOff: {
      en: 'Warmth to warmth — Andy',
      es: 'De calor a calor — Andy',
    },
  },
]

export function getMood(id: MoodId): MoodCluster {
  const mood = moodClusters.find((m) => m.id === id)
  if (!mood) throw new Error(`Unknown mood: ${id}`)
  return mood
}

export function envelopesForMood(moodId: MoodId | 'all'): Envelope[] {
  if (moodId === 'all') return envelopes
  return envelopes.filter((e) => e.moodId === moodId)
}

/** Local calendar YYYY-MM-DD vs optional unlockDate */
export function isEnvelopeUnlocked(envelope: Envelope, todayKey: string): boolean {
  if (!envelope.unlockDate) return true
  return todayKey >= envelope.unlockDate
}
