import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { CodeEditorCommand, useCodeEditorCommands, type TextInputCommand } from '../codeEditorCommands'
import { getEditableCodeLines, getTypedLines, getTypingDelays, getTypingMultipliers, normalizeCodeLines } from '../codeFiles'
import { useCodeHistory } from '../useCodeHistory'
import { useCodeTyping } from '../useCodeTyping'

import { focusCodeCaret, getFocusedCodeCaret } from './caret'
import { CodeRow } from './CodeRow'
import { getLineJoin } from './lineEdits'

import type { CodeCaret, EditableCodeLine } from '../codeFiles'
import type { LevCodeEditorProps } from './'

import './Styles.sass'

export const LevCodeEditor = ({ 
className,
filename, 
contents: sourceContents,
speed,
typed,
active,
wrap, 
disableItemsEdit, 
focus, 
focusAtEnd, 
caretLineNumber
}: LevCodeEditorProps) => {
  const intro = useMemo(() => normalizeCodeLines(sourceContents), [sourceContents])
  const multipliers = useMemo(() => getTypingMultipliers(intro, speed), [intro, speed])
  const delays = useMemo(() => getTypingDelays(intro), [intro])
  const typedLength = useCodeTyping(multipliers, delays, typed)
  const typing = typed && typedLength < multipliers.length
  const {
    edits,
    edit,
    restore,
  } = useCodeHistory(typed && !typing && multipliers.length > 0 ? 0 : null, intro, disableItemsEdit)
  const contents = typing ? getTypedLines(intro, typedLength) : edits[0] ?? getEditableCodeLines(intro)
  const onEdit = (value: EditableCodeLine[], caret: CodeCaret | null) => edit(0, { contents, caret }, value)
  const onHistory = (direction: 'undo' | 'redo', caret: CodeCaret | null) => restore(0, direction, { contents, caret })
  const lines = contents.length ? contents : ['']
  const [activeRow, setActiveRow] = useState<number | null>(null)
  const editor = useRef<HTMLDivElement>(null)
  const pendingCaret = useRef<CodeCaret | null>(null)
  const isActive = useRef(false)
  const lastRow = lines.length - 1

  const moveCaret = (caret: CodeCaret) => focusCodeCaret(editor.current, lines, caret)

  useLayoutEffect(() => {
    if (!active || typing || !focus || isActive.current) return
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

  const editText = (command: TextInputCommand, input: HTMLTextAreaElement) => {
    const row = Number(input.dataset.row)
    if (command === 'lineBreak') {
      insertText(row, input, '\n')
      return true
    }
    if (input.selectionStart !== input.selectionEnd) return false
    const join = getLineJoin(lines, row, input.selectionStart, command)
    if (!join) return false
    replaceRows(join.row, join.count, join.replacement, join.caret)
    return true
  }

  const onTextKey = (event: KeyboardEvent<HTMLTextAreaElement>, row: number) => {
    if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey) return
    const input = event.currentTarget
    const { 
selectionStart, 
selectionEnd, 
value 
} = input
    const { key } = event

    const editCommand = key === 'Enter' ? 'lineBreak' : key === 'Backspace' ? 'backward' : key === 'Delete' ? 'forward' : null
    if (editCommand && (key === 'Enter' || !event.shiftKey) && editText(editCommand, input)) {
      event.preventDefault()
      return
    }
    if (event.shiftKey || selectionStart !== selectionEnd) return

    if (key === 'ArrowLeft' && selectionStart === 0 && row > 0) {
      event.preventDefault()
      moveCaret({ row: row - 1, column: Infinity })
    } else if (key === 'ArrowRight' && selectionEnd === value.length && row < lastRow) {
      event.preventDefault()
      moveCaret({ row: row + 1, column: 0 })
    } else if ((key === 'ArrowUp' || key === 'ArrowDown') && leaveWrappedRow(input, key)) {
      const destination = row + (key === 'ArrowUp' ? -1 : 1)
      if (destination < 0 || destination > lastRow) return
      event.preventDefault()
      moveCaret({ row: destination, column: typeof lines[destination] === 'string' ? selectionStart : 0 })
    }
  }

  const onEmbeddedKey = (event: KeyboardEvent<HTMLElement>, row: number, side: number) => {
    if (side === 1 && (event.key === 'Delete' || event.key === 'Backspace')) {
      event.preventDefault()
      if (disableItemsEdit) return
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
  }, editText)

  return (
    <div
      className={className ? `lev-code__editor ${className}` : 'lev-code__editor'}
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
          disableItemsEdit={disableItemsEdit}
          wrap={wrap}
          onFocus={() => setActiveRow(row)}
          onEdit={(value, previousCaret, selectionStart) => {
            const parts = value.split(/\r\n?|\n/)
            const beforeCaret = value.slice(0, selectionStart).split(/\r\n?|\n/)
            const caret = parts.length > 1
              ? { row: row + beforeCaret.length - 1, column: beforeCaret[beforeCaret.length - 1].length }
              : undefined
            replaceRows(row, 1, parts, caret, previousCaret)
          }}
          moveCaret={moveCaret}
          insertText={(input, text) => insertText(row, input, text)}
          onTextKey={(event) => onTextKey(event, row)}
          onEmbeddedKey={(event, side) => onEmbeddedKey(event, row, side)}
        />
      ))}
    </div>
  )
}
