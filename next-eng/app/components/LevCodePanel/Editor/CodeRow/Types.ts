import type { CodeCaret, EditableCodeLine } from '../../codeFiles'
import type { KeyboardEvent } from 'react'


export type CodeRowProps = {
  line: EditableCodeLine
  row: number
  active: boolean
  typing: boolean
  disableItemsEdit: boolean
  wrap: boolean
  onFocus: () => void
  onEdit: (value: string, previousCaret: CodeCaret, selectionStart: number) => void
  moveCaret: (caret: CodeCaret) => void
  insertText: (input: HTMLTextAreaElement, text: string) => void
  onTextKey: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  onEmbeddedKey: (event: KeyboardEvent<HTMLElement>, side: number) => void
}
