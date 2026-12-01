import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'

import type { CodeCaret, EditableCodeLine } from './codeFiles'
import { CodeEditorCommand, useCodeEditorCommands } from './codeEditorCommands'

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

  const moveCaret = ({ row, column }: CodeCaret) => {
    const target = editor.current?.querySelector<HTMLTextAreaElement | HTMLButtonElement>(
      `[data-row="${row}"][data-column="${typeof lines[row] === 'string' ? 0 : Number(column > 0)}"]`,
    )
    target?.focus({ preventScroll: true })
    if (target instanceof HTMLTextAreaElement) {
      const offset = Math.min(column, target.value.length)
      target.setSelectionRange(offset, offset)
    }

    const viewport = editor.current
    if (!viewport || !target) return
    const rowElement = target.closest('.lev-code__row')
    if (!rowElement) return
    const rowBounds = rowElement.getBoundingClientRect()
    const viewportBounds = viewport.getBoundingClientRect()
    if (rowBounds.top < viewportBounds.top) viewport.scrollTop += rowBounds.top - viewportBounds.top
    else if (rowBounds.bottom > viewportBounds.bottom) viewport.scrollTop += rowBounds.bottom - viewportBounds.bottom
  }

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

  const getFocusedCaret = () => {
    const target = document.activeElement
    if (!(target instanceof HTMLElement) || !editor.current?.contains(target)) return null

    const row = Number(target.dataset.row)
    if (!Number.isInteger(row)) return null
    const column = target instanceof HTMLTextAreaElement ? target.selectionStart : Number(target.dataset.column)
    return { row, column }
  }

  const replaceRows = (
    row: number,
    count: number,
    replacement: EditableCodeLine[],
    caret?: CodeCaret,
    previousCaret = getFocusedCaret(),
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

    const currentCaret = getFocusedCaret()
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
      {lines.map((line, row) => {
        const active = row === (typing ? lastRow : activeRow)
        const isText = typeof line === 'string'
        const comment = isText && line.trimStart().startsWith('//')

        return (
          <div
            className='lev-code__row'
            data-active={active}
            data-image-editable={!isText && !typing}
            key={row}
            onPointerDown={!isText && !typing ? (event) => {
              if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button'))) return
              const image = event.currentTarget.querySelector('img')
              if (!image) return

              const bounds = image.getBoundingClientRect()
              event.preventDefault()
              moveCaret({ row, column: Number(event.clientX >= bounds.left + bounds.width / 2) })
            } : undefined}
          >
            <div className='lev-code__number' aria-hidden='true'>{row + 1}</div>
            {isText ? (
              <div className='lev-code__text' data-comment={comment}>
                <div className='lev-code__measure' aria-hidden='true'>
                  {line}
                  {typing && active && <span className='lev-code__typing-caret' />}
                  {'\u200b'}
                </div>
                {!typing && (
                  <textarea
                    className='lev-code__contents'
                    data-row={row}
                    data-column={0}
                    aria-label={`Line ${row + 1}`}
                    value={line}
                    rows={1}
                    wrap={wrap ? 'soft' : 'off'}
                    spellCheck={false}
                    onFocus={() => setActiveRow(row)}
                    onChange={(event) => {
                      const { selectionStart, value } = event.currentTarget
                      const previousColumn = Math.max(0, Math.min(line.length, selectionStart + line.length - value.length))
                      replaceRows(row, 1, [value], undefined, { row, column: previousColumn })
                    }}
                    onKeyDown={(event) => onTextKey(event, row)}
                    onPaste={(event) => {
                      const text = event.clipboardData.getData('text/plain')
                      if (!/[\r\n]/.test(text)) return
                      event.preventDefault()
                      insertText(row, event.currentTarget, text)
                    }}
                  />
                )}
              </div>
            ) : (
              <div className='lev-code__image'>
                {[0, 1].map((side) => (
                  <button
                    type='button'
                    key={side}
                    className='lev-code__image-caret'
                    data-row={row}
                    data-column={side}
                    disabled={typing}
                    aria-label={`Line ${row + 1}, ${side ? 'after' : 'before'} image`}
                    onFocus={() => setActiveRow(row)}
                    onKeyDown={(event) => onImageKey(event, row, side)}
                  />
                ))}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={line.src} alt={`Image on line ${row + 1}`} draggable={false} style={{ maxWidth: line.maxWidth }} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
