import type { LocalizedString } from '../i18n/types'

export type StoryPage = {
  id: string
  /** Base filename under /story/ — code tries .png, then .jpg, then .webp */
  image: string
  title: LocalizedString
  titleJp: string
  body: LocalizedString
}

/**
 * Gatito's Big Adventure — split by scene across 15 illustrated pages.
 * Drop finished art into public/story/ using these filenames (png preferred).
 */
export const STORY_PAGES: StoryPage[] = [
  {
    id: '01-cover',
    image: '01-cover',
    title: { en: 'Gatito’s Big Adventure', es: 'La gran aventura de Gatito' },
    titleJp: 'ガティトの大冒険',
    body: {
      en: `If you ask any passport control officer in Europe, they will tell you that most housecats do not have a frequent-flyer status. Most housecats are perfectly content staring at a single dust mote in a sunbeam for six hours and considering that a busy Tuesday.

Then again, most housecats are not Mars.

Of course, nobody actually calls him Mars. To the world—and especially to the girl who owns his heart—he is simply Gatito. A title of pure royalty, even if it technically just means "little cat."`,
      es: `Si le preguntas a cualquier agente de control de pasaportes en Europa, te dirá que la mayoría de los gatos de casa no tienen estatus de viajero frecuente. La mayoría de los gatos de casa están perfectamente contentos mirando una sola mota de polvo en un rayo de sol durante seis horas y considerando que eso ha sido un martes ajetreado.

Aunque, claro, la mayoría de los gatos de casa no son Mars.

Por supuesto, nadie lo llama realmente Mars. Para el mundo—y sobre todo para la chica que es dueña de su corazón—él es simplemente Gatito. Un título de pura realeza, aunque técnicamente solo signifique «gatito».`,
    },
  },
  {
    id: '02-shanghai',
    image: '02-shanghai',
    title: { en: 'Shanghai', es: 'Shanghái' },
    titleJp: '上海',
    body: {
      en: `His story didn’t begin in a cozy living room, nor in the sunny streets of Andalusia. It began in China, where a spirited Spanish girl from Sevilla was studying abroad in the sprawling, neon-lit chaos of Shanghai.`,
      es: `Su historia no empezó en un salón acogedor, ni en las calles soleadas de Andalucía. Empezó en China, donde una chica española de Sevilla, llena de brío, estudiaba en el extranjero, en el caos inmenso y de neón de Shanghái.`,
    },
  },
  {
    id: '03-village',
    image: '03-village',
    title: { en: 'A Quiet Village', es: 'Un pueblo tranquilo' },
    titleJp: '静かな村',
    body: {
      en: `One day, she found herself in a quiet Chinese village, visiting a litter of newborn kittens. She hadn't necessarily planned on leaving with a lifelong shadow, or perhaps the universe simply nudged her in the right direction. Either way, through a series of happy accidents and undeniable fate, a tiny, wide-eyed kitten chose her.`,
      es: `Un día se encontró en un pueblo chino tranquilo, visitando una camada de gatitos recién nacidos. No tenía necesariamente pensado irse con una sombra para toda la vida, o quizá el universo simplemente la empujó en la dirección correcta. En cualquier caso, entre una serie de accidentes felices y un destino innegable, un gatito diminuto, de ojos muy abiertos, la eligió.`,
    },
  },
  {
    id: '04-chaos',
    image: '04-chaos',
    title: { en: 'Apartment Chaos', es: 'Caos en el piso' },
    titleJp: '大騒動',
    body: {
      en: `Back in their Shanghai apartment, the great romance began. Gatito, raised as a strict indoor gentleman, quickly decided that his primary job was to love his new mama fiercely—and his secondary job was to commit absolute, unfiltered boy-cat chaos the exact second she left for university. Curtains were scaled, mysterious objects were batted under the sofa, and innocent rolls of toilet paper met untimely ends.`,
      es: `De vuelta en su piso de Shanghái, empezó el gran romance. Gatito, criado como un caballero estrictamente de interior, decidió enseguida que su trabajo principal era querer a su nueva mamá con ferocidad—y su trabajo secundario era cometer un caos absoluto y sin filtro de gato-niño en el preciso segundo en que ella se iba a la universidad. Se escalaron cortinas, se empujaron objetos misteriosos bajo el sofá, y rollos inocentes de papel higiénico encontraron un final prematuro.`,
    },
  },
  {
    id: '05-angel',
    image: '05-angel',
    title: { en: 'When the Key Turns', es: 'Cuando gira la llave' },
    titleJp: '天使の瞬間',
    body: {
      en: `Yet, the moment her key turned in the lock, he transformed back into an angel, purring like a tiny motorboat. Day by day, in a city millions of miles from home, they became each other’s whole world.`,
      es: `Sin embargo, en el momento en que su llave giraba en la cerradura, él volvía a transformarse en un ángel, ronroneando como una motorita diminuta. Día a día, en una ciudad a millones de kilómetros de casa, se convirtieron en el mundo entero el uno del otro.`,
    },
  },
  {
    id: '06-moving',
    image: '06-moving',
    title: { en: 'Graduation Move', es: 'Mudanza de graduación' },
    titleJp: '卒業の旅立ち',
    body: {
      en: `When graduation rolled around, it was time for the next chapter. Most people pack suitcases when they move continents; she packed a cat carrier. Together, they traded the skyline of Shanghai for a brand-new adventure in Germany, moving in with her new boyfriend.`,
      es: `Cuando llegó la graduación, tocaba el siguiente capítulo. La mayoría de la gente hace las maletas cuando se muda de continente; ella preparó un transportín. Juntos, cambiaron el perfil de Shanghái por una aventura nueva en Alemania, y se fueron a vivir con su nuevo novio.`,
    },
  },
  {
    id: '07-germany',
    image: '07-germany',
    title: { en: 'Germany', es: 'Alemania' },
    titleJp: 'ドイツ',
    body: {
      en: `It was a big leap—new smells, new languages, and a distinct lack of Shanghai street noise—but as long as Gatito had his mama, he was fearless. In fact, he quickly developed a taste for the European jet-set lifestyle.`,
      es: `Fue un salto grande—olores nuevos, idiomas nuevos y una clara falta del ruido de las calles de Shanghái—, pero mientras Gatito tuviera a su mamá, no tenía miedo. De hecho, enseguida le cogió el gusto al estilo de vida jet-set europeo.`,
    },
  },
  {
    id: '08-black-forest',
    image: '08-black-forest',
    title: { en: 'Black Forest', es: 'Selva Negra' },
    titleJp: '黒い森',
    body: {
      en: `He became a road-trip cat, peering majestically out the car window as they wound through the fairy-tale pines of the Black Forest, probably wondering why these German trees smelled so different from the ones back in China.`,
      es: `Se convirtió en un gato de viajes por carretera, asomándose con majestad por la ventanilla mientras serpenteaban entre los pinos de cuento de la Selva Negra, probablemente preguntándose por qué estos árboles alemanes olían tan distinto a los de China.`,
    },
  },
  {
    id: '09-sevilla',
    image: '09-sevilla',
    title: { en: 'Decision for Sevilla', es: 'Decisión por Sevilla' },
    titleJp: 'セビージャへ',
    body: {
      en: `Eventually, though, the girl’s own wanderlust meant she was traveling constantly, and a globe-trotting lifestyle isn't always easy on a cat who prefers his afternoon naps uninterrupted. So, she made the hardest, most loving decision a cat-mama can make: she took him to her family in Sevilla.`,
      es: `Al final, sin embargo, el propio afán de viajar de la chica hizo que estuviera siempre de un lado para otro, y un estilo de vida de trotamundos no siempre es fácil para un gato que prefiere que no le interrumpan la siesta de la tarde. Así que tomó la decisión más difícil y más llena de amor que puede tomar una mamá de gato: lo llevó con su familia en Sevilla.`,
    },
  },
  {
    id: '10-asia-standoff',
    image: '10-asia-standoff',
    title: { en: 'Asia Standoff', es: 'Cara a cara con Asia' },
    titleJp: 'アジア対峙',
    body: {
      en: `At first, Sevilla was a shock to the system. Not only was the sun brighter and the language louder, but there was also a local resident who wasn't entirely thrilled about the new roommate: another cat, whose name—in a twist of pure comedic destiny—happened to be Asia.

For a Chinese-born cat to move across the globe to southern Spain only to square off against a cat named Asia was almost too poetic to be true. Their early days were full of dramatic side-eyes, puffed tails, and territorial negotiations.`,
      es: `Al principio, Sevilla fue un shock. No solo el sol era más brillante y el idioma más alto, sino que además había un residente local que no estaba del todo encantado con el nuevo compañero de piso: otro gato, cuyo nombre—en un giro de puro destino cómico—resultó ser Asia.

Que un gato nacido en China cruzara el mundo hasta el sur de España solo para enfrentarse a un gato llamado Asia era casi demasiado poético para ser verdad. Sus primeros días estuvieron llenos de miradas de reojo dramáticas, colas erizadas y negociaciones territoriales.`,
    },
  },
  {
    id: '11-truce',
    image: '11-truce',
    title: { en: 'The Truce', es: 'La tregua' },
    titleJp: '休戦協定',
    body: {
      en: `Eventually, however, the truce was signed, and Asia and Gatito became the best of friends, ruling the Andalusian household as a bilingual, international duo.`,
      es: `Al final, sin embargo, se firmó la tregua, y Asia y Gatito se hicieron los mejores amigos, gobernando el hogar andaluz como un dúo bilingüe e internacional.`,
    },
  },
  {
    id: '12-paparazzi',
    image: '12-paparazzi',
    title: { en: 'Family Paparazzi', es: 'Los paparazzi de la familia' },
    titleJp: '家族パパラッチ',
    body: {
      en: `Even though they now live in different countries, the invisible string tying Gatito to his mama in Germany has never stretched thin. Gatito has no idea that he is actually a micro-celebrity; every single day, the family paparazzi in Sevilla film his latest antics—stretching in the sun, bothering Asia, demanding treats—and beam the footage straight to Germany. Watching him on her phone, she knows he is safe, spoiled, and happy.`,
      es: `Aunque ahora viven en países distintos, el hilo invisible que une a Gatito con su mamá en Alemania nunca se ha aflojado. Gatito no tiene ni idea de que en realidad es una microcelebridad; cada día, los paparazzi de la familia en Sevilla graban sus últimas travesuras—estirándose al sol, molestando a Asia, pidiendo chuches—y envían las imágenes directas a Alemania. Al verlo en el móvil, ella sabe que está a salvo, mimado y feliz.`,
    },
  },
  {
    id: '13-reunion',
    image: '13-reunion',
    title: { en: 'Reunion', es: 'Reencuentro' },
    titleJp: '再会',
    body: {
      en: `And when she does fly home to Sevilla? Everything else ceases to exist. The moment she walks through the door, Gatito glues himself to her side like Velcro. They make up for months of missed cuddles in a matter of hours, inseparable from morning until night.`,
      es: `¿Y cuando ella vuela a casa, a Sevilla? Todo lo demás deja de existir. En el momento en que cruza la puerta, Gatito se le pega al lado como un velcro. Recuperan en unas horas los mimos de meses, inseparables de la mañana a la noche.`,
    },
  },
  {
    id: '14-portugal',
    image: '14-portugal',
    title: { en: 'Portugal', es: 'Portugal' },
    titleJp: 'ポルトガル',
    body: {
      en: `On one of those visits, the whole crew—mama, boyfriend, and Gatito—even packed up the car for another international road trip, cruising across the border into Portugal, adding yet another stamp to his imaginary passport.`,
      es: `En una de esas visitas, todo el equipo—mamá, el novio y Gatito—incluso preparó el coche para otro viaje internacional por carretera, cruzando la frontera hacia Portugal y añadiendo otro sello más a su pasaporte imaginario.`,
    },
  },
  {
    id: '15-ending',
    image: '15-ending',
    title: { en: 'Meant to Find Each Other', es: 'Destinados a encontrarse' },
    titleJp: '運命の糸',
    body: {
      en: `When you stop and think about it, his official, unused name makes all the sense in the world. He was named Mars—a planet millions of miles away, floating out in the vast universe. He started in a village in China, found a girl from Spain, explored the forests of Germany, and sunbathed in Portugal.

Distance has never meant a thing to them. Whether they are sharing a pillow in Sevilla or separated by a thousand miles and a smartphone screen, one thing is certain: in a very big, very crowded universe, Gatito and his mama were always meant to find each other.`,
      es: `Cuando te paras a pensarlo, su nombre oficial, que nunca se usa, tiene todo el sentido del mundo. Lo llamaron Mars—un planeta a millones de kilómetros, flotando en el vasto universo. Empezó en un pueblo de China, encontró a una chica de España, exploró los bosques de Alemania y tomó el sol en Portugal.

La distancia nunca ha significado nada para ellos. Ya compartan una almohada en Sevilla o los separen mil kilómetros y la pantalla de un móvil, una cosa es segura: en un universo muy grande y muy lleno, Gatito y su mamá siempre estuvieron destinados a encontrarse.`,
    },
  },
]

export const STORY_PAGE_COUNT = STORY_PAGES.length
