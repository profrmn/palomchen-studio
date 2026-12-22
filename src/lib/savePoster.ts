/** Save a poster image to the device via Web Share or download. */

export async function savePosterImage(
  src: string,
  filename: string,
): Promise<'shared' | 'downloaded'> {
  const response = await fetch(src)
  if (!response.ok) throw new Error('Failed to fetch poster')
  const blob = await response.blob()
  const file = new File([blob], filename, { type: blob.type || 'image/jpeg' })

  const canShareFiles =
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })

  if (canShareFiles) {
    try {
      await navigator.share({
        files: [file],
        title: filename,
      })
      return 'shared'
    } catch (err) {
      // User cancelled share — don't fall through to download noise
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err
      }
      /* fall through to download */
    }
  }

  const url = URL.createObjectURL(blob)
  try {
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1500)
  }
  return 'downloaded'
}
