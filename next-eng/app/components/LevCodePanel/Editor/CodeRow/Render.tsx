import type { KeyboardEvent } from 'react'

import type { CodeCaret, EditableCodeLine } from '../../codeFiles'
import CodeImage from '../CodeImage/Render'

import './Styles.sass'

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
  onEmbeddedKey: (event: KeyboardEvent<HTMLElement>, side: number) => void;
}

export default function CodeRow({
  line, row, active, typing, wrap, onFocus, onEdit, moveCaret, insertText, onTextKey, onEmbeddedKey,
}: Props) {
  const isText = typeof line === 'string'
  const comment = isText && line.trimStart().startsWith('//')

  return (
    <div
      className='lev-code__row'
      role='presentation'
      data-active={active}
      data-embedded-editable={!isText && !typing}
      onClick={!isText && !typing ? (event) => {
        if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button, a'))) return
        const item = event.currentTarget.querySelector('img, .lev-code__link-button')
        if (!item) return

        const bounds = item.getBoundingClientRect()
        moveCaret({ row, column: Number(event.clientX >= bounds.left + bounds.width / 2) })
      } : undefined}
    >
      <div className='lev-code__number' aria-hidden='true'>{row + 1}</div>
      {isText ? (
        <div className='lev-code__text' data-comment={comment}>
          <div className='lev-code__measure' aria-hidden='true'>
            {typing && active && line.length > 0 ? (
              <>
                {line.slice(0, -1)}
                <span key={line.length} className='lev-code__typed-letter'>{line.slice(-1)}</span>
              </>
            ) : line}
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
        <div className='lev-code__embedded' data-embedded-type={line.type}>
          {[0, 1].map((side) => {
            const caretProps = {
              className: 'lev-code__embedded-caret',
              'data-row': row,
              'data-column': side,
              'aria-label': `Line ${row + 1}, ${side ? 'after' : 'before'} ${line.type === 'img' ? 'image' : 'link'}`,
              onFocus,
              onKeyDown: (event: KeyboardEvent<HTMLElement>) => onEmbeddedKey(event, side),
            }

            return line.type === 'img' && line.appearPixelated ? (
              <span key={side} {...caretProps} role='group' tabIndex={typing ? undefined : -1} />
            ) : (
              <button
                key={side}
                {...caretProps}
                type='button'
                disabled={typing}
                onClick={() => moveCaret({ row, column: side })}
              />
            )
          })}
          {line.type === 'img' ? (
            <CodeImage key={line.src} image={line} alt={`Image on line ${row + 1}`} />
          ) : line.link ? (
            <a
              className='lev-code__link-button'
              href={line.link}
              target={line.newTab ? '_blank' : undefined}
              rel={line.newTab ? 'noopener noreferrer' : undefined}
            >
              {line.title}
            </a>
          ) : (
            <button type='button' className='lev-code__link-button' disabled>
              {line.title}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
