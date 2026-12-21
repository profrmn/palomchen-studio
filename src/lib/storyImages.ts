const EXT_ORDER = ['png', 'jpg', 'jpeg', 'webp'] as const

const cache = new Map<string, string | null>()

/** Resolve the first existing image for a story page basename under /story/. */
export async function resolveStoryImage(basename: string): Promise<string | null> {
  if (cache.has(basename)) return cache.get(basename) ?? null

  for (const ext of EXT_ORDER) {
    const url = `${import.meta.env.BASE_URL}story/${basename}.${ext}`
    const ok = await probeImage(url)
    if (ok) {
      cache.set(basename, url)
      return url
    }
  }

  cache.set(basename, null)
  return null
}

function probeImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image()
    const done = (value: boolean) => {
      img.onload = null
      img.onerror = null
      resolve(value)
    }
    img.onload = () => done(true)
    img.onerror = () => done(false)
    img.src = url
  })
}
