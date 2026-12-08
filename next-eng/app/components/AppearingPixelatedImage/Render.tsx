'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

import { createRevealPixels, RANDOM_PIXELS_MAX_LINGER_MS } from './pixels'

import type { AppearingPixelatedImageProps } from './Types'

import './Styles.sass'


const DEFAULT_REVEAL_DURATION_MS = 1000
const CANVAS_PADDING = 28


export const AppearingPixelatedImage = ({
  src,
  trigger,
  alt = '',
  duration = DEFAULT_REVEAL_DURATION_MS
}: AppearingPixelatedImageProps) => {
  const image = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const artwork = image.current
    const overlay = canvas.current
    if (!trigger || !artwork || !overlay) return

    let frame = 0
    let clearPixels: (() => void) | undefined
    const setProgress = (progress: number) => artwork.style.setProperty('--reveal-progress', `${progress * 100}%`)

    const start = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setProgress(1)
        return
      }

      const pixels = createRevealPixels(artwork, overlay, CANVAS_PADDING, duration)
      clearPixels = pixels?.clear
      let startTime: number | undefined
      const step = (now: number) => {
        startTime ??= now
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        setProgress(progress)

        const endTime = pixels ? duration + RANDOM_PIXELS_MAX_LINGER_MS : duration
        if (elapsed >= endTime) {
          pixels?.clear()
          return
        }

        pixels?.draw(elapsed, progress)
        frame = window.requestAnimationFrame(step)
      }
      frame = window.requestAnimationFrame(step)
    }

    if (artwork.complete && artwork.naturalWidth) start()
    else artwork.addEventListener('load', start, { once: true })

    return () => {
      artwork.removeEventListener('load', start)
      window.cancelAnimationFrame(frame)
      clearPixels?.()
      artwork.style.removeProperty('--reveal-progress')
    }
  }, [src, trigger, duration])

  return (
    <div
      className='appearing-pixelated-image'
      aria-hidden={!trigger || undefined}
      style={{ '--pixel-canvas-padding': `${CANVAS_PADDING}px` } as CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} ref={image} draggable={false} />
      <canvas ref={canvas} aria-hidden='true' />
    </div>
  )
}
