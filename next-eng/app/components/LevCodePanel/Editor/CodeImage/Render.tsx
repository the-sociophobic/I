import { useEffect, useState } from 'react'

import { AppearingPixelatedImage } from '../../../AppearingPixelatedImage'

import { useFirstShown } from './useFirstShown'

import type { CodeImageProps } from './'

export const CodeImage = ({
  image,
  alt,
  duration
}: CodeImageProps) => {
  const [imageLoaded, setImageLoaded] = useState(!image.loadAfterWindowLoad)

  useEffect(() => {
    const loadImage = () => setImageLoaded(true)
    if (!image.loadAfterWindowLoad) return
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(loadImage, 0)
      return () => window.clearTimeout(timer)
    }

    window.addEventListener('load', loadImage, { once: true })
    return () => window.removeEventListener('load', loadImage)
  }, [image.loadAfterWindowLoad])

  const {
    ref,
    firstShown
  } = useFirstShown(image.appearPixelated === true)

  if (!imageLoaded) return null

  if (!image.appearPixelated) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image.src} alt={alt} draggable={false} style={{ maxWidth: image.maxWidth }} />
  }

  const relativeWidth = image.maxWidth?.endsWith('%')

  return (
    <div
      ref={ref}
      className='lev-code__pixelated-image'
      data-relative-width={relativeWidth}
      style={{ maxWidth: image.maxWidth, width: relativeWidth ? image.maxWidth : undefined }}
    >
      <AppearingPixelatedImage
        src={image.src}
        alt={alt}
        trigger={firstShown}
        duration={duration}
        imgRevealDelay={image.imgRevealDelay}
      />
    </div>
  )
}
