import { AppearingPixelatedImage } from '../../../AppearingPixelatedImage'

import { useFirstShown } from './useFirstShown'

import type { CodeImageProps } from './'

export const CodeImage = ({
  image,
  alt,
  duration
}: CodeImageProps) => {
  const {
    ref,
    firstShown
  } = useFirstShown(image.appearPixelated === true)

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
