import { useEffect, useLayoutEffect, useRef, useState } from 'react'

type Props = {
  filename: string;
  contents: string;
  typing: boolean;
  focus: boolean;
  focusAtEnd: boolean;
  caretLineNumber: number;
  onEdit: (value: string) => void;
}

export default function LevCodeEditor({ filename, contents, typing, focus, focusAtEnd, caretLineNumber, onEdit }: Props) {
  const [caretPosition, setCaretPosition] = useState(0)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const displayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focus) return
    const input = inputRef.current
    if (!input) return

    const initialLines = input.value.split('\n')
    const lineNumber = Number.isFinite(caretLineNumber)
      ? Math.min(Math.max(1, Math.trunc(caretLineNumber)), initialLines.length)
      : 1
    const position = focusAtEnd ? input.value.length : initialLines.slice(0, lineNumber).join('\n').length

    input.setSelectionRange(position, position)
    input.focus({ preventScroll: true })
  }, [focus, focusAtEnd, caretLineNumber])

  const lines = contents.split(/\r?\n/)
  const caretLine = contents.slice(0, typing ? contents.length : caretPosition).split('\n').length - 1

  useLayoutEffect(() => {
    const display = displayRef.current
    const input = inputRef.current
    if (!display || !input) return

    if (typing) {
      const row = display.children[caretLine]
      display.scrollLeft = Math.max(0, row.scrollWidth - display.clientWidth)
    } else {
      display.scrollLeft = input.scrollLeft
    }
  }, [caretLine, contents, typing])

  function updateSelection(input: HTMLTextAreaElement) {
    setCaretPosition(input.selectionDirection === 'backward' ? input.selectionStart : input.selectionEnd)
  }

  return (
    <div className='lev-code__editor'>
      <div className='lev-code__lines'>
        <div className='lev-code__numbers' aria-hidden='true'>
          {contents && lines.map((_, index) => (
            <div className={index === caretLine ? 'lev-code__number--active' : undefined} key={index}>{index + 1}</div>
          ))}
        </div>
        <div className='lev-code__surface'>
          <div className='lev-code__display' ref={displayRef} aria-hidden='true'>
            {lines.map((line, index) => (
              <div
                className={`lev-code__row${index === caretLine ? ' lev-code__row--active' : ''}${line.trimStart().startsWith('//') ? ' lev-code__row--comment' : ''}`}
                key={index}
              >
                {line}
                {typing && index === caretLine && <span className='lev-code__typing-caret' />}
              </div>
            ))}
          </div>
          <textarea
            ref={inputRef}
            className='lev-code__contents'
            aria-label={`Edit ${filename}`}
            value={contents}
            readOnly={typing}
            rows={Math.max(7, lines.length)}
            wrap='off'
            spellCheck={false}
            onFocus={(event) => updateSelection(event.currentTarget)}
            onSelect={(event) => updateSelection(event.currentTarget)}
            onScroll={(event) => {
              if (displayRef.current) displayRef.current.scrollLeft = event.currentTarget.scrollLeft
            }}
            onChange={(event) => {
              const value = event.currentTarget.value
              updateSelection(event.currentTarget)
              onEdit(value)
            }}
          />
        </div>
      </div>
    </div>
  )
}
