export type StoryPage = {
  id: string
  /** Base filename under /story/ — code tries .png, then .jpg, then .webp */
  image: string
  title: string
  titleJp: string
  body: string
}

/**
 * Gatito's Big Adventure — split by scene across 15 illustrated pages.
 * Drop finished art into public/story/ using these filenames (png preferred).
 */
export const STORY_PAGES: StoryPage[] = [
  {
    id: '01-cover',
    image: '01-cover',
    title: 'Gatito’s Big Adventure',
    titleJp: 'ガティトの大冒険',
    body: `If you ask any passport control officer in Europe, they will tell you that most housecats do not have a frequent-flyer status. Most housecats are perfectly content staring at a single dust mote in a sunbeam for six hours and considering that a busy Tuesday.

Then again, most housecats are not Mars.

Of course, nobody actually calls him Mars. To the world—and especially to the girl who owns his heart—he is simply Gatito. A title of pure royalty, even if it technically just means "little cat."`,
  },
  {
    id: '02-shanghai',
    image: '02-shanghai',
    title: 'Shanghai',
    titleJp: '上海',
    body: `His story didn’t begin in a cozy living room, nor in the sunny streets of Andalusia. It began in China, where a spirited Spanish girl from Sevilla was studying abroad in the sprawling, neon-lit chaos of Shanghai.`,
  },
  {
    id: '03-village',
    image: '03-village',
    title: 'A Quiet Village',
    titleJp: '静かな村',
    body: `One day, she found herself in a quiet Chinese village, visiting a litter of newborn kittens. She hadn't necessarily planned on leaving with a lifelong shadow, or perhaps the universe simply nudged her in the right direction. Either way, through a series of happy accidents and undeniable fate, a tiny, wide-eyed kitten chose her.`,
  },
  {
    id: '04-chaos',
    image: '04-chaos',
    title: 'Apartment Chaos',
    titleJp: '大騒動',
    body: `Back in their Shanghai apartment, the great romance began. Gatito, raised as a strict indoor gentleman, quickly decided that his primary job was to love his new mama fiercely—and his secondary job was to commit absolute, unfiltered boy-cat chaos the exact second she left for university. Curtains were scaled, mysterious objects were batted under the sofa, and innocent rolls of toilet paper met untimely ends.`,
  },
  {
    id: '05-angel',
    image: '05-angel',
    title: 'When the Key Turns',
    titleJp: '天使の瞬間',
    body: `Yet, the moment her key turned in the lock, he transformed back into an angel, purring like a tiny motorboat. Day by day, in a city millions of miles from home, they became each other’s whole world.`,
  },
  {
    id: '06-moving',
    image: '06-moving',
    title: 'Graduation Move',
    titleJp: '卒業の旅立ち',
    body: `When graduation rolled around, it was time for the next chapter. Most people pack suitcases when they move continents; she packed a cat carrier. Together, they traded the skyline of Shanghai for a brand-new adventure in Germany, moving in with her new boyfriend.`,
  },
  {
    id: '07-germany',
    image: '07-germany',
    title: 'Germany',
    titleJp: 'ドイツ',
    body: `It was a big leap—new smells, new languages, and a distinct lack of Shanghai street noise—but as long as Gatito had his mama, he was fearless. In fact, he quickly developed a taste for the European jet-set lifestyle.`,
  },
  {
    id: '08-black-forest',
    image: '08-black-forest',
    title: 'Black Forest',
    titleJp: '黒い森',
    body: `He became a road-trip cat, peering majestically out the car window as they wound through the fairy-tale pines of the Black Forest, probably wondering why these German trees smelled so different from the ones back in China.`,
  },
  {
    id: '09-sevilla',
    image: '09-sevilla',
    title: 'Decision for Sevilla',
    titleJp: 'セビージャへ',
    body: `Eventually, though, the girl’s own wanderlust meant she was traveling constantly, and a globe-trotting lifestyle isn't always easy on a cat who prefers his afternoon naps uninterrupted. So, she made the hardest, most loving decision a cat-mama can make: she took him to her family in Sevilla.`,
  },
  {
    id: '10-asia-standoff',
    image: '10-asia-standoff',
    title: 'Asia Standoff',
    titleJp: 'アジア対峙',
    body: `At first, Sevilla was a shock to the system. Not only was the sun brighter and the language louder, but there was also a local resident who wasn't entirely thrilled about the new roommate: another cat, whose name—in a twist of pure comedic destiny—happened to be Asia.

For a Chinese-born cat to move across the globe to southern Spain only to square off against a cat named Asia was almost too poetic to be true. Their early days were full of dramatic side-eyes, puffed tails, and territorial negotiations.`,
  },
  {
    id: '11-truce',
    image: '11-truce',
    title: 'The Truce',
    titleJp: '休戦協定',
    body: `Eventually, however, the truce was signed, and Asia and Gatito became the best of friends, ruling the Andalusian household as a bilingual, international duo.`,
  },
  {
    id: '12-paparazzi',
    image: '12-paparazzi',
    title: 'Family Paparazzi',
    titleJp: '家族パパラッチ',
    body: `Even though they now live in different countries, the invisible string tying Gatito to his mama in Germany has never stretched thin. Gatito has no idea that he is actually a micro-celebrity; every single day, the family paparazzi in Sevilla film his latest antics—stretching in the sun, bothering Asia, demanding treats—and beam the footage straight to Germany. Watching him on her phone, she knows he is safe, spoiled, and happy.`,
  },
  {
    id: '13-reunion',
    image: '13-reunion',
    title: 'Reunion',
    titleJp: '再会',
    body: `And when she does fly home to Sevilla? Everything else ceases to exist. The moment she walks through the door, Gatito glues himself to her side like Velcro. They make up for months of missed cuddles in a matter of hours, inseparable from morning until night.`,
  },
  {
    id: '14-portugal',
    image: '14-portugal',
    title: 'Portugal',
    titleJp: 'ポルトガル',
    body: `On one of those visits, the whole crew—mama, boyfriend, and Gatito—even packed up the car for another international road trip, cruising across the border into Portugal, adding yet another stamp to his imaginary passport.`,
  },
  {
    id: '15-ending',
    image: '15-ending',
    title: 'Meant to Find Each Other',
    titleJp: '運命の糸',
    body: `When you stop and think about it, his official, unused name makes all the sense in the world. He was named Mars—a planet millions of miles away, floating out in the vast universe. He started in a village in China, found a girl from Spain, explored the forests of Germany, and sunbathed in Portugal.

Distance has never meant a thing to them. Whether they are sharing a pillow in Sevilla or separated by a thousand miles and a smartphone screen, one thing is certain: in a very big, very crowded universe, Gatito and his mama were always meant to find each other.`,
  },
]

export const STORY_PAGE_COUNT = STORY_PAGES.length
