import type { ImageOrText } from '../codeFiles'

export type LevCodeEditorProps = {
  className?: string
  filename: string
  contents: ImageOrText[]
  speed?: number
  typed: boolean
  active: boolean
  wrap: boolean
  disableItemsEdit: boolean
  focus: boolean
  focusAtEnd: boolean
  caretLineNumber: number
}
