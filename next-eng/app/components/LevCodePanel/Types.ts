import type { CodeFile } from './codeFiles'

export type LevCodePanelProps = {
  files: CodeFile[]
  initialTab?: number
  caretLineNumber?: number
  typed?: boolean
  focus?: boolean
  wrap?: boolean
  height?: number
  rowHeight?: number
  fontSize?: number
  fontSizeMobile?: number
  className?: string
  disableItemsEdit?: boolean
}
