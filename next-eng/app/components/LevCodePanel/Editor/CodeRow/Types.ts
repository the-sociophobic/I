import type { KeyboardEvent } from 'react'

import type { CodeCaret, EditableCodeLine } from '../../codeFiles'

export type CodeRowProps = {
  line: EditableCodeLine
  row: number
  active: boolean
  typing: boolean
  wrap: boolean
  onFocus: () => void
  onEdit: (value: string, previousCaret: CodeCaret, selectionStart: number) => void
  moveCaret: (caret: CodeCaret) => void
  insertText: (input: HTMLTextAreaElement, text: string) => void
  onTextKey: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  onEmbeddedKey: (event: KeyboardEvent<HTMLElement>, side: number) => void
}
