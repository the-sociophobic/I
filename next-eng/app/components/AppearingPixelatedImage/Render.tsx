'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

import { createRevealPixels } from './pixels'

import type { AppearingPixelatedImageProps } from './Types'

import './Styles.sass'


const DEFAULT_REVEAL_DURATION_MS = 1000
const CANVAS_PADDING = 28


export const AppearingPixelatedImage = ({
  src,
  trigger,
  alt = '',
  duration = DEFAULT_REVEAL_DURATION_MS,
  imgRevealDelay = 0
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
        const pixelProgress = Math.min(elapsed / duration, 1)
        const imageProgress = Math.min(Math.max((elapsed - imgRevealDelay) / duration, 0), 1)
        setProgress(imageProgress)

        const hasLivePixels = pixels?.draw(elapsed, pixelProgress)
        if (imageProgress >= 1 && !hasLivePixels) return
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
  }, [src, trigger, duration, imgRevealDelay])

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
