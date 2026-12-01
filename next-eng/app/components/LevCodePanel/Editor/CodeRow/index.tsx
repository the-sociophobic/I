import type { KeyboardEvent } from 'react'

import type { CodeCaret, EditableCodeLine } from '../../codeFiles'

import './index.sass'

type Props = {
  line: EditableCodeLine;
  row: number;
  active: boolean;
  typing: boolean;
  wrap: boolean;
  onFocus: () => void;
  onEdit: (value: string, previousCaret: CodeCaret, selectionStart: number) => void;
  moveCaret: (caret: CodeCaret) => void;
  insertText: (input: HTMLTextAreaElement, text: string) => void;
  onTextKey: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  onImageKey: (event: KeyboardEvent<HTMLButtonElement>, side: number) => void;
}

export default function CodeRow({
  line, row, active, typing, wrap, onFocus, onEdit, moveCaret, insertText, onTextKey, onImageKey,
}: Props) {
  const isText = typeof line === 'string'
  const comment = isText && line.trimStart().startsWith('//')

  return (
    <div
      className='lev-code__row'
      role='presentation'
      data-active={active}
      data-image-editable={!isText && !typing}
      onClick={!isText && !typing ? (event) => {
        if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button'))) return
        const image = event.currentTarget.querySelector('img')
        if (!image) return

        const bounds = image.getBoundingClientRect()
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
              onFocus={onFocus}
              onChange={(event) => {
                const { selectionStart, value } = event.currentTarget
                const previousColumn = Math.max(0, Math.min(line.length, selectionStart + line.length - value.length))
                onEdit(value, { row, column: previousColumn }, selectionStart)
              }}
              onKeyDown={(event) => onTextKey(event)}
              onPaste={(event) => {
                const text = event.clipboardData.getData('text/plain')
                if (!/[\r\n]/.test(text)) return
                event.preventDefault()
                insertText(event.currentTarget, text)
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
              onFocus={onFocus}
              onClick={() => moveCaret({ row, column: side })}
              onKeyDown={(event) => onImageKey(event, side)}
            />
          ))}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={line.src} alt={`Image on line ${row + 1}`} draggable={false} style={{ maxWidth: line.maxWidth }} />
        </div>
      )}
    </div>
  )
}
