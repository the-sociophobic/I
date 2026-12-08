import AppearingPixelatedImage from '../../../AppearingPixelatedImage/Render'
import type { EditableCodeLine } from '../../codeFiles'
import { useFirstShown } from './useFirstShown'

type Props = {
  image: Extract<EditableCodeLine, { type: 'img' }>;
  alt: string;
}

export default function CodeImage({ image, alt }: Props) {
  const { ref, firstShown } = useFirstShown(image.appearPixelated === true)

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
      <AppearingPixelatedImage src={image.src} alt={alt} trigger={firstShown} />
    </div>
  )
}
