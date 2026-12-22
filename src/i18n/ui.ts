import type { Lang, LocalizedString } from './types'
import { pick } from './types'

const s = (en: string, es: string): LocalizedString => ({ en, es })

/** All shared UI chrome strings (not daily content / story pages). */
export const ui = {
  // Nav
  navAria: s('Main', 'Principal'),
  tabToday: s('Today', 'Hoy'),
  tabDraw: s('Draw', 'Dibujar'),
  tabArt: s('Art', 'Arte'),
  tabLetters: s('Letters', 'Cartas'),
  tabStory: s('Story', 'Cuento'),
  tabPlay: s('Play', 'Jugar'),

  // Language toggle
  langToggleAria: s('Language', 'Idioma'),
  langEn: s('EN', 'EN'),
  langEs: s('ES', 'ES'),

  // Welcome
  welcomeAria: s('Welcome', 'Bienvenida'),
  welcomeFrom: s('From Andy, with love', 'De Andy, con cariño'),
  welcomeLede: s(
    'This is your little daily creative space — a prompt, a note from me, and a place to doodle. Everything stays on your phone. Gatito is already waiting.',
    'Este es tu pequeño espacio creativo de cada día: un reto, una nota mía y un sitio para garabatear. Todo se queda en tu teléfono. Gatito ya te está esperando.',
  ),
  welcomeCta: s('Enter your studio', 'Entra en tu estudio'),

  // Today
  todayStudio: s('Studio', 'Estudio'),
  todayHeading: s('Today’s page', 'La página de hoy'),
  streakTitle: s('Drawing streak', 'Racha de dibujo'),
  dayStreak: s('day streak', 'días seguidos'),
  dayStreakOne: s('day streak', 'día seguido'),
  noteFromAndy: s('A note from Andy', 'Una nota de Andy'),
  drawingPrompt: s('Drawing prompt', 'Reto de dibujo'),
  openTodaysDrawing: s('Open today’s drawing', 'Abrir el dibujo de hoy'),
  startDoodling: s('Start doodling', 'Empezar a dibujar'),
  savedOnDevice: s('Saved on this device', 'Guardado en este dispositivo'),
  waitingFirstLines: s('Waiting for your first lines', 'Esperando tus primeros trazos'),
  openWhenTeaserLabel: s('Open When…', 'Ábrela cuando…'),
  openWhenTeaserBody: s(
    'A drawer of sealed letters for cozy, creative, playful, and dreaming days — open one whenever your heart asks.',
    'Un cajón de cartas selladas para días acogedores, creativos, juguetones y soñadores — ábrela cuando el corazón lo pida.',
  ),
  openWhenTeaserCta: s('Open the drawer', 'Abrir el cajón'),

  // Letters
  lettersEyebrow: s('From Andy', 'De Andy'),
  lettersHeading: s('Open When…', 'Ábrela cuando…'),
  lettersLede: s(
    'Sealed little letters for bright moods only. Tap a wax seal when the moment fits — or let me pick one for you.',
    'Cartitas selladas solo para estados de ánimo luminosos. Toca un sello de lacre cuando encaje el momento — o deja que yo elija una por ti.',
  ),
  lettersOpened: s('{opened} / {total} opened', '{opened} / {total} abiertas'),
  lettersMoodFilter: s('Mood filter', 'Filtro de ánimo'),
  lettersMoodAll: s('All moods', 'Todos'),
  lettersPickOne: s('Pick one for me', 'Elige una por mí'),
  lettersOpenWhen: s('Open when…', 'Ábrela cuando…'),
  lettersSealed: s('Sealed', 'Sellada'),
  lettersOpenedSeal: s('Opened · keep forever', 'Abierta · para siempre'),
  lettersLocked: s('Not yet — a date waits', 'Aún no — espera una fecha'),
  lettersUnsealing: s('Unsealing…', 'Abriendo el sello…'),
  lettersKeepClose: s('Keep close', 'Guardar cerquita'),

  // Draw
  drawStudio: s('Studio', 'Estudio'),
  drawTitle: s('Draw today’s prompt', 'Dibuja el reto de hoy'),
  drawingTools: s('Drawing tools', 'Herramientas de dibujo'),
  colors: s('Colors', 'Colores'),
  brushSize: s('Brush size', 'Tamaño del pincel'),
  colorSwatch: s('Color', 'Color'),
  eraser: s('Eraser', 'Borrador'),
  undo: s('Undo', 'Deshacer'),
  clear: s('Clear', 'Limpiar'),
  photoUpload: s('Photo / upload', 'Foto / subir'),
  download: s('Download', 'Descargar'),
  saveDrawing: s('Save drawing', 'Guardar dibujo'),
  saving: s('Saving…', 'Guardando…'),
  msgSaved: s('Saved on this device — Gatito is proud.', 'Guardado en este dispositivo — Gatito está orgulloso.'),
  msgSaveError: s('Could not save. Try again?', 'No se pudo guardar. ¿Lo intentamos otra vez?'),
  msgDownloadFailed: s('Download failed.', 'La descarga falló.'),
  msgPhotoPlaced: s(
    'Photo placed on the page — doodle over it or save.',
    'Foto colocada en la página — dibuja encima o guárdala.',
  ),

  // Gallery
  galleryWaiting: s('Your gallery is waiting', 'Tu galería te espera'),
  galleryEmptyBody: s(
    'Save a doodle or photo for today’s prompt and it will appear here by date — only on this device.',
    'Guarda un garabato o una foto del reto de hoy y aparecerá aquí por fecha — solo en este dispositivo.',
  ),
  galleryKeptClose: s('Kept close', 'Bien cerquita'),
  galleryHeading: s('Doodle gallery', 'Galería de garabatos'),
  galleryMeta: s('{count} saved · {streak}-day streak', '{count} guardados · racha de {streak} días'),
  gallerySavedOne: s('saved', 'guardado'),
  gallerySavedMany: s('saved', 'guardados'),
  galleryStreakOne: s('{streak}-day streak', 'racha de {streak} día'),
  galleryStreakMany: s('{streak}-day streak', 'racha de {streak} días'),
  drawingFor: s('Drawing for {date}', 'Dibujo del {date}'),
  drawingDetail: s('Drawing detail', 'Detalle del dibujo'),
  close: s('Close', 'Cerrar'),
  delete: s('Delete', 'Borrar'),

  // Story
  pictureBook: s('Picture book', 'Cuento ilustrado'),
  storyHeading: s('Gatito’s Big Adventure', 'La gran aventura de Gatito'),
  pageOf: s('Page {n} of {total}', 'Página {n} de {total}'),
  illustrationSoon: s('Illustration coming soon', 'Ilustración muy pronto'),
  previousPage: s('Previous page', 'Página anterior'),
  nextPage: s('Next page', 'Página siguiente'),
  pages: s('Pages', 'Páginas'),
  pageN: s('Page {n}', 'Página {n}'),
  back: s('← Back', '← Atrás'),
  next: s('Next →', 'Siguiente →'),
  swipeHint: s('Swipe left or right to turn the page', 'Desliza a izquierda o derecha para pasar página'),

  // Play hub
  playHubEyebrow: s('Play', 'Jugar'),
  playHubHeading: s('Choose a game', 'Elige un juego'),
  playSwitchAria: s('Game picker', 'Selector de juego'),
  playBlocksTab: s('Gatito Blocks', 'Bloques de Gatito'),
  playBlocksTabJp: s('弁当', '弁当'),
  playJourneyTab: s('Gatito’s Journey', 'El viaje de Gatito'),
  playJourneyTabJp: s('旅', '旅'),

  // Game — Gatito’s Journey
  miniGame: s('Mini game', 'Minijuego'),
  gameTitle: s('Gatito’s Journey', 'El viaje de Gatito'),
  gameSub: s('Tap to hop · collect yarn · dodge shoes', 'Toca para saltar · recoge ovillos · esquiva zapatos'),
  highScore: s('High score', 'Récord'),
  best: s('best', 'mejor'),
  score: s('Score {n}', 'Puntos {n}'),
  readyGatito: s('Ready, Gatito?', '¿Listo, Gatito?'),
  gameIntro: s(
    'Hop through Shanghai, the Black Forest, Sevilla, and Portugal. Grab yarn balls & treats. Asia might pop by for a cheeky high-five.',
    'Salta por Shanghái, la Selva Negra, Sevilla y Portugal. Atrapa ovillos y premios. Asia puede aparecer para un choca esos cinco.',
  ),
  startJourney: s('Start journey', 'Empezar viaje'),
  journeyComplete: s('Journey complete', 'Viaje completado'),
  points: s('{n} points', '{n} puntos'),
  playAgain: s('Play again', 'Jugar otra vez'),
  gameHint: s(
    'Short sessions (~1–2 min) · offline · high score saved on this phone',
    'Partidas cortas (~1–2 min) · sin conexión · récord guardado en este teléfono',
  ),
  gameCanvasAria: s('Gatito journey game', 'Juego del viaje de Gatito'),
  asiaYell: s('Asia!', '¡Asia!'),
  biomeShanghai: s('Shanghai', 'Shanghái'),
  biomeBlackForest: s('Black Forest', 'Selva Negra'),
  biomeSevilla: s('Sevilla', 'Sevilla'),
  biomePortugal: s('Portugal', 'Portugal'),
  endHigh: s(
    'New high score, mi amor — Gatito is so proud of you.',
    'Nuevo récord, mi amor — Gatito está muy orgulloso de ti.',
  ),
  endGreat: s(
    'What a journey — from Shanghai to Portugal with yarn in his paws.',
    'Qué viaje — de Shanghái a Portugal con ovillos entre las patas.',
  ),
  endGood: s(
    'Asia would high-five that run. Treats for everyone.',
    'Asia te daría un choca esos cinco. Premios para todos.',
  ),
  endSoft: s(
    'Even short adventures count. Gatito still chooses you every time.',
    'Hasta las aventuras cortas cuentan. Gatito te elige siempre.',
  ),

  // Gatito Blocks / Bento de Gatito
  blocksEyebrow: s('Bento puzzle', 'Puzzle bentō'),
  blocksTitle: s('Gatito’s Bento', 'Bento de Gatito'),
  blocksSub: s(
    'Drag or tap pieces onto the wooden board · clear rows & columns · unlock travel posters',
    'Arrastra o toca piezas sobre la tabla · limpia filas y columnas · desbloquea pósters de viaje',
  ),
  blocksScore: s('Score', 'Puntos'),
  blocksBest: s('Best', 'Récord'),
  blocksLines: s('Lines', 'Líneas'),
  blocksLifetimeLines: s('Lifetime lines', 'Líneas totales'),
  blocksNewGame: s('New game', 'Nueva partida'),
  blocksCombo: s('Combo ×{n}!', '¡Combo ×{n}!'),
  blocksGameOver: s('Board full', 'Tablero lleno'),
  blocksGameOverBody: s(
    'No more pieces fit — what a cozy bento run.',
    'Ya no cabe ninguna pieza — qué partida tan acogedora.',
  ),
  blocksThisRun: s('This run', 'Esta partida'),
  blocksKeepPlaying: s('Keep playing', 'Seguir jugando'),
  blocksTrayAria: s('Piece tray', 'Bandeja de piezas'),
  blocksBoardAria: s('Bento block board', 'Tablero de bloques bentō'),
  blocksSelectHint: s('Tap a piece, then tap the board', 'Toca una pieza y luego el tablero'),
  blocksDragHint: s(
    'Drag pieces onto the board, or tap to select & place',
    'Arrastra piezas al tablero, o toca para elegir y colocar',
  ),
  blocksNextPoster: s(
    '{current} / {next} lines · Next: {title}',
    '{current} / {next} líneas · Siguiente: {title}',
  ),
  blocksAllPosters: s('All 8 posters unlocked!', '¡Los 8 pósters desbloqueados!'),
  blocksAlbumBtn: s('Album {n} / 8', 'Álbum {n} / 8'),
  blocksAlbumTitle: s('Poster Album', 'Álbum de pósters'),
  blocksAlbumLede: s(
    'Travel posters Gatito collects as you clear lines — save your favorites as wallpapers.',
    'Pósters de viaje que Gatito colecciona al limpiar líneas — guarda tus favoritos como fondos.',
  ),
  blocksAlbumLocked: s('Unlock at {n} lines', 'Desbloquea con {n} líneas'),
  blocksAlbumMystery: s('Mystery postcard', 'Postal misteriosa'),
  blocksUnlocked: s('Poster unlocked!', '¡Póster desbloqueado!'),
  blocksUnlockedStamp: s('New', 'Nuevo'),
  blocksSavePoster: s('Save poster', 'Guardar póster'),
  blocksSavingPoster: s('Saving…', 'Guardando…'),
  blocksPosterSaved: s('Saved — check your downloads', 'Guardado — mira tus descargas'),
  blocksPosterShare: s('Share / save', 'Compartir / guardar'),
  blocksViewerClose: s('Close poster', 'Cerrar póster'),
  blocksHanko: s('済', '済'),

  // Shared
  gatitoAria: s('Gatito the cat', 'Gatito el gato'),
} as const satisfies Record<string, LocalizedString>

export type UiKey = keyof typeof ui

export function t(lang: Lang, key: UiKey): string {
  return pick(lang, ui[key])
}

export function tf(lang: Lang, key: UiKey, vars: Record<string, string | number>): string {
  return t(lang, key).replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''))
}
