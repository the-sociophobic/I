import type { CodeCaret, EditableCodeLine } from '../codeFiles'

export type LevCodeEditorProps = {
  filename: string
  contents: EditableCodeLine[]
  typing: boolean
  wrap: boolean
  disableItemsEdit: boolean
  focus: boolean
  focusAtEnd: boolean
  caretLineNumber: number
  onEdit: (value: EditableCodeLine[], previousCaret: CodeCaret | null) => void
  onHistory: (direction: 'undo' | 'redo', caret: CodeCaret | null) => CodeCaret | null | undefined
}
