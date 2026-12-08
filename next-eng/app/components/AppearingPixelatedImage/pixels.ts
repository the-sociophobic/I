const PIXEL_SIZES = [8, 16]
const PIXEL_GRID_SIZE = 8
const REFERENCE_IMAGE_WIDTH_PX = 100
const EDGE_LIFETIME_MS = 70
const EDGE_LIFETIME_VARIATION_MS = 170
const RANDOM_PIXELS_NUMBER = 4
const RANDOM_PIXELS_EARLY_FRACTION = .5
const RANDOM_PIXELS_EARLY_MIN_MS = 100
const RANDOM_PIXELS_EARLY_VARIATION_MS = 300
const RANDOM_PIXELS_LINGER_MIN_MS = 180
export const RANDOM_PIXELS_MAX_LINGER_MS = 450
const EDGE_PIXELS_PER_SPAWN = 3
const EDGE_SPAWN_INTERVAL_MS = 22
const EDGE_SPREAD_PX = 22
const ATLAS_SIZE = 48
const OPAQUE_ALPHA_THRESHOLD = 220
const MAX_DEVICE_PIXEL_RATIO = 2

type Point = { x: number; y: number }
type Particle = Point & { sample: Point; size: number; expiresAt: number }

const randomItem = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)]

const snapToGrid = (position: number) => Math.round(position / PIXEL_GRID_SIZE) * PIXEL_GRID_SIZE

const getImageSamples = (image: HTMLImageElement) => {
  const atlas = document.createElement('canvas')
  atlas.width = ATLAS_SIZE
  atlas.height = ATLAS_SIZE
  const context = atlas.getContext('2d', { willReadFrequently: true })
  if (!context) return

  context.drawImage(image, 0, 0, ATLAS_SIZE, ATLAS_SIZE)
  const samples: Point[] = []
  try {
    const { data } = context.getImageData(0, 0, ATLAS_SIZE, ATLAS_SIZE)
    for (let y = 0; y < ATLAS_SIZE; y++) {
      for (let x = 0; x < ATLAS_SIZE; x++) {
        if (data[(y * ATLAS_SIZE + x) * 4 + 3] > OPAQUE_ALPHA_THRESHOLD) samples.push({ x, y })
      }
    }
  } catch {
    // Cross-origin artwork can still supply cropped samples without reading its pixels.
    for (let y = 0; y < ATLAS_SIZE; y++) {
      for (let x = 0; x < ATLAS_SIZE; x++) samples.push({ x, y })
    }
  }

  return { atlas, samples }
}

export const createRevealPixels = (image: HTMLImageElement, canvas: HTMLCanvasElement, padding: number, revealDuration: number) => {
  const pixels = getImageSamples(image)
  const context = canvas.getContext('2d')
  if (!pixels?.samples.length || !context) return

  const width = image.clientWidth
  const height = image.clientHeight
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO)
  canvas.width = Math.ceil((width + 2 * padding) * ratio)
  canvas.height = Math.ceil((height + 2 * padding) * ratio)
  context.scale(ratio, ratio)
  context.translate(padding, padding)
  context.imageSmoothingEnabled = false

  const widthRatio = width / REFERENCE_IMAGE_WIDTH_PX
  const randomPixelCount = Math.max(1, Math.round(RANDOM_PIXELS_NUMBER * widthRatio))
  const edgePixelsPerSpawn = Math.max(1, Math.round(EDGE_PIXELS_PER_SPAWN * widthRatio))
  const earlyPixelCount = Math.min(randomPixelCount - 1, Math.round(randomPixelCount * RANDOM_PIXELS_EARLY_FRACTION))
  const firstEarlyPixel = Math.floor(Math.random() * randomPixelCount)
  const outsidePixels = Array.from({ length: randomPixelCount }, (_, index) => {
    const size = randomItem(PIXEL_SIZES)
    const gap = Math.random() < .5 ? 0 : PIXEL_GRID_SIZE
    const x = index % 2 === 0 ? -size - gap : Math.ceil(width / PIXEL_GRID_SIZE) * PIXEL_GRID_SIZE + gap
    const y = snapToGrid((index + Math.random()) * height / randomPixelCount - size / 2)
    const early = (index - firstEarlyPixel + randomPixelCount) % randomPixelCount < earlyPixelCount
    const expiresAt = early
      ? revealDuration - RANDOM_PIXELS_EARLY_MIN_MS - Math.random() * RANDOM_PIXELS_EARLY_VARIATION_MS
      : revealDuration + RANDOM_PIXELS_LINGER_MIN_MS + Math.random() * (RANDOM_PIXELS_MAX_LINGER_MS - RANDOM_PIXELS_LINGER_MIN_MS)
    return { sample: randomItem(pixels.samples), size, x, y, expiresAt }
  })
  let particles: Particle[] = []
  let nextSpawn = 0

  const clear = () => context.clearRect(-padding, -padding, width + 2 * padding + 1, height + 2 * padding + 1)

  const draw = (elapsed: number, progress: number) => {
    const frontier = height * progress
    if (progress < 1 && elapsed >= nextSpawn) {
      nextSpawn = elapsed + EDGE_SPAWN_INTERVAL_MS
      for (let i = 0; i < edgePixelsPerSpawn; i++) {
        const size = randomItem(PIXEL_SIZES)
        particles.push({
          sample: randomItem(pixels.samples),
          size,
          x: snapToGrid(Math.random() * width - size / 2),
          y: snapToGrid(frontier - size / 2 + (Math.random() - .5) * EDGE_SPREAD_PX),
          expiresAt: elapsed + EDGE_LIFETIME_MS + Math.random() * EDGE_LIFETIME_VARIATION_MS,
        })
      }
    }

    clear()
    particles = progress < 1 ? particles.filter(({ expiresAt }) => expiresAt > elapsed) : []
    for (const { 
sample, 
x, 
y, 
size, 
expiresAt 
} of [...outsidePixels, ...particles]) {
      if (expiresAt <= elapsed) continue
      context.drawImage(pixels.atlas, sample.x, sample.y, 1, 1, x, y, size, size)
    }
  }

  return { draw, clear }
}
