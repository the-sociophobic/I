import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

import type { CodeCaret, EditableCodeLine } from '../codeFiles'
import { CodeEditorCommand, useCodeEditorCommands } from '../codeEditorCommands'
import CodeRow from './CodeRow'
import { focusCodeCaret, getFocusedCodeCaret } from './caret'

import './index.sass'

type Props = {
  filename: string;
  contents: EditableCodeLine[];
  typing: boolean;
  wrap: boolean;
  focus: boolean;
  focusAtEnd: boolean;
  caretLineNumber: number;
  onEdit: (value: EditableCodeLine[], previousCaret: CodeCaret | null) => void;
  onHistory: (direction: 'undo' | 'redo', caret: CodeCaret | null) => CodeCaret | null | undefined;
}


export default function LevCodeEditor({ filename, contents, typing, wrap, focus, focusAtEnd, caretLineNumber, onEdit, onHistory }: Props) {
  const lines = contents.length ? contents : ['']
  const [activeRow, setActiveRow] = useState<number | null>(null)
  const editor = useRef<HTMLDivElement>(null)
  const pendingCaret = useRef<CodeCaret | null>(null)
  const isActive = useRef(false)
  const lastRow = lines.length - 1

  const moveCaret = (caret: CodeCaret) => focusCodeCaret(editor.current, lines, caret)

  useLayoutEffect(() => {
    if (!focus || isActive.current) return
    isActive.current = true

    const requestedRow = Number.isFinite(caretLineNumber) ? Math.trunc(caretLineNumber) - 1 : 0
    moveCaret(focusAtEnd
      ? { row: lastRow, column: Infinity }
      : { row: Math.max(0, Math.min(lastRow, requestedRow)), column: 0 })
  })

  useLayoutEffect(() => {
    if (!pendingCaret.current) return
    moveCaret(pendingCaret.current)
    pendingCaret.current = null
  })

  const replaceRows = (
    row: number,
    count: number,
    replacement: EditableCodeLine[],
    caret?: CodeCaret,
    previousCaret = getFocusedCodeCaret(editor.current),
  ) => {
    pendingCaret.current = caret ?? null
    onEdit([...lines.slice(0, row), ...replacement, ...lines.slice(row + count)], previousCaret)
  }

  const insertText = (row: number, input: HTMLTextAreaElement, text: string) => {
    const parts = text.split(/\r\n?|\n/)
    const tail = parts.length - 1
    const endColumn = parts[tail].length + (tail === 0 ? input.selectionStart : 0)
    parts[0] = input.value.slice(0, input.selectionStart) + parts[0]
    parts[tail] += input.value.slice(input.selectionEnd)
    replaceRows(row, 1, parts, { row: row + tail, column: endColumn })
  }

  const leaveWrappedRow = (input: HTMLTextAreaElement, key: string) => {
    if (!wrap || !input.value) return true
    const text = input.previousElementSibling?.firstChild
    if (!(text instanceof Text)) return true
    const range = document.createRange()
    range.setStart(text, input.selectionStart)
    range.collapse(true)
    const caret = range.getBoundingClientRect()
    range.selectNodeContents(text)
    const bounds = range.getBoundingClientRect()
    return key === 'ArrowUp' ? caret.top <= bounds.top : caret.bottom >= bounds.bottom
  }

  const onTextKey = (event: KeyboardEvent<HTMLTextAreaElement>, row: number) => {
    if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey) return
    const input = event.currentTarget
    const { selectionStart, selectionEnd, value } = input
    const { key } = event

    if (key === 'Enter') {
      event.preventDefault()
      insertText(row, input, '\n')
      return
    }
    if (event.shiftKey || selectionStart !== selectionEnd) return

    const previous = lines[row - 1]
    const next = lines[row + 1]
    const atStart = selectionStart === 0
    const atEnd = selectionEnd === value.length

    if (key === 'Backspace' && atStart && typeof previous === 'string') {
      event.preventDefault()
      replaceRows(row - 1, 2, [previous + value], { row: row - 1, column: previous.length })
    } else if (key === 'Delete' && atEnd && typeof next === 'string') {
      event.preventDefault()
      replaceRows(row, 2, [value + next], { row, column: selectionStart })
    } else if (key === 'ArrowLeft' && atStart && row > 0) {
      event.preventDefault()
      moveCaret({ row: row - 1, column: Infinity })
    } else if (key === 'ArrowRight' && atEnd && row < lastRow) {
      event.preventDefault()
      moveCaret({ row: row + 1, column: 0 })
    } else if ((key === 'ArrowUp' || key === 'ArrowDown') && leaveWrappedRow(input, key)) {
      const destination = row + (key === 'ArrowUp' ? -1 : 1)
      if (destination < 0 || destination > lastRow) return
      event.preventDefault()
      moveCaret({ row: destination, column: typeof lines[destination] === 'string' ? selectionStart : 0 })
    }
  }

  const onImageKey = (event: KeyboardEvent<HTMLButtonElement>, row: number, side: number) => {
    if (side === 1 && (event.key === 'Delete' || event.key === 'Backspace')) {
      event.preventDefault()
      const caret = row < lastRow
        ? { row, column: 0 }
        : { row: Math.max(0, row - 1), column: Infinity }
      replaceRows(row, 1, [], caret)
      return
    }

    const targets: Record<string, CodeCaret> = {
      ArrowLeft: side ? { row, column: 0 } : { row: row - 1, column: Infinity },
      ArrowRight: side ? { row: row + 1, column: 0 } : { row, column: 1 },
      ArrowUp: { row: row - 1, column: side },
      ArrowDown: { row: row + 1, column: side },
    }
    const target = targets[event.key]
    if (!target || target.row < 0 || target.row > lastRow) return
    event.preventDefault()
    moveCaret(target)
  }

  useCodeEditorCommands(editor, !typing, (command) => {
    if (command === CodeEditorCommand.Blur) {
      const target = document.activeElement
      if (target instanceof HTMLElement && editor.current?.contains(target)) target.blur()
      return
    }

    const currentCaret = getFocusedCodeCaret(editor.current)
    const restoredCaret = onHistory(command === CodeEditorCommand.Undo ? 'undo' : 'redo', currentCaret)
    if (restoredCaret !== undefined) pendingCaret.current = restoredCaret ?? currentCaret
  })

  return (
    <div
      className='lev-code__editor'
      data-wrap={wrap}
      ref={editor}
      role='group'
      aria-label={`Edit ${filename}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveRow(null)
      }}
    >
      {lines.map((line, row) => (
        <CodeRow
          key={row}
          line={line}
          row={row}
          active={row === (typing ? lastRow : activeRow)}
          typing={typing}
          wrap={wrap}
          onFocus={() => setActiveRow(row)}
          onEdit={(value, previousCaret) => replaceRows(row, 1, [value], undefined, previousCaret)}
          moveCaret={moveCaret}
          insertText={(input, text) => insertText(row, input, text)}
          onTextKey={(event) => onTextKey(event, row)}
          onImageKey={(event, side) => onImageKey(event, row, side)}
        />
      ))}
    </div>
  )
}
