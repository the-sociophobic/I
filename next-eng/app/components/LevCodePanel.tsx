'use client'

import { useEffect, useId, useRef, useState } from 'react'
import './LevCodePanel.sass'

type CodeFile = { name: string; contents: string }

type Props = {
  files: CodeFile[];
  initialTab?: number;
  caretLineNumber?: number;
}

export default function LevCodePanel({ files, initialTab = 0, caretLineNumber = 1 }: Props) {
  const id = useId()
  const [selected, setSelected] = useState(initialTab)
  const [edits, setEdits] = useState<Record<number, string>>({})
  const [caretPosition, setCaretPosition] = useState(0)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const displayRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const input = inputRef.current
    if (!input) return

    const initialLines = input.value.split('\n')
    const lineNumber = Number.isFinite(caretLineNumber)
      ? Math.min(Math.max(1, Math.trunc(caretLineNumber)), initialLines.length)
      : 1
    const position = initialLines.slice(0, lineNumber).join('\n').length

    input.setSelectionRange(position, position)
    input.focus({ preventScroll: true })
  }, [caretLineNumber])

  const tabs = files.slice(0, 3)
  const activeIndex = tabs[selected] ? selected : 0
  const active = tabs[activeIndex]
  if (!active) return null

  const contents = (edits[activeIndex] ?? active.contents).replace(/\r\n/g, '\n')
  const lines = contents.split(/\r?\n/)
  const caretLine = contents.slice(0, caretPosition).split('\n').length - 1

  function updateSelection(input: HTMLTextAreaElement) {
    setCaretPosition(input.selectionDirection === 'backward' ? input.selectionStart : input.selectionEnd)
  }

  return (
    <section className='lev-code' aria-label='Code preview'>
      <div className='lev-code__tabs' role='tablist' aria-label='Files'>
        {tabs.map((file, index) => (
          <button
            className='lev-code__tab'
            type='button'
            role='tab'
            key={index}
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel`}
            aria-selected={index === activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => {
              setSelected(index)
              setCaretPosition(0)
            }}
            onKeyDown={(event) => {
              const destinations: Record<string, number> = {
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              }
              const next = destinations[event.key]
              if (typeof next !== 'number') return
              event.preventDefault()
              setSelected(next)
              setCaretPosition(0)
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
          >
            <span className={`lev-code__icon${file.name.endsWith('.json') ? ' lev-code__icon--json' : ''}`} aria-hidden='true'>
              {file.name.endsWith('.json') ? '{ }' : 'TS'}
            </span>
            <span className='lev-code__filename'>{file.name}</span>
            {edits[index] !== undefined && edits[index] !== file.contents.replace(/\r\n/g, '\n') && (
              <span className='lev-code__dirty' role='img' aria-label='Modified' />
            )}
          </button>
        ))}
      </div>
      <div
        className='lev-code__panel'
        role='tabpanel'
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${activeIndex}`}
        tabIndex={0}
      >

        <div className='lev-code__path'>src <span>›</span> {active.name}</div>

        <div className='lev-code__editor'>
          <div className='lev-code__lines'>
            <div className='lev-code__numbers' aria-hidden='true'>
              {contents && lines.map((_, index) => (
                <div className={index === caretLine ? 'lev-code__number--active' : undefined} key={index}>{index + 1}</div>
              ))}
            </div>
            <div className='lev-code__surface'>
              <div className='lev-code__display' ref={displayRef} key={`display-${activeIndex}`} aria-hidden='true'>
                {lines.map((line, index) => (
                  <div
                    className={`lev-code__row${index === caretLine ? ' lev-code__row--active' : ''}${line.trimStart().startsWith('//') ? ' lev-code__row--comment' : ''}`}
                    key={index}
                  >
                    {line}
                  </div>
                ))}
              </div>
              <textarea
                key={`input-${activeIndex}`}
                ref={inputRef}
                className='lev-code__contents'
                aria-label={`Edit ${active.name}`}
                value={contents}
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
                  setEdits((previous) => ({ ...previous, [activeIndex]: value }))
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
