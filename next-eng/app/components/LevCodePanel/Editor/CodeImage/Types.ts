import type { EditableCodeLine } from '../../codeFiles'

export type CodeImageProps = {
  image: Extract<EditableCodeLine, { type: 'img' }>
  alt: string
  duration?: number
}
