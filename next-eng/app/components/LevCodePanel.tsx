'use client'

import { useId, useState } from 'react'
import LevCodeTabs from './LevCodeTabs'
import LevCodeEditor from './LevCodeEditor'
import { useCodeTyping } from './useCodeTyping'

import './LevCodePanel.sass'


export type CodeFile = { name: string; contents: string }

type Props = {
  files: CodeFile[];
  initialTab?: number;
  caretLineNumber?: number;
  typed?: boolean;
  focus?: boolean;
}

export default function LevCodePanel({ files, initialTab = 0, caretLineNumber = 1, typed = false, focus = false }: Props) {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const [edits, setEdits] = useState<Record<number, string>>({})
  const tabs = files.slice(0, 3)
  const introIndex = tabs[initialTab] ? initialTab : 0
  const intro = tabs[introIndex]?.contents.replace(/\r\n/g, '\n') ?? ''
  const typedLength = useCodeTyping(intro, typed)
  const introPending = typed && typedLength < intro.length

  const activeIndex = selected !== null && tabs[selected] ? selected : introIndex
  const active = tabs[activeIndex]
  if (!active) return null

  const typing = introPending && activeIndex === introIndex
  const contents = typing
    ? intro.slice(0, typedLength)
    : (edits[activeIndex] ?? active.contents).replace(/\r\n/g, '\n')
  return (
    <section className='lev-code' aria-label='Code preview' data-intro-complete={typed && !introPending}>
      <LevCodeTabs
        id={id}
        tabs={tabs}
        activeIndex={activeIndex}
        edits={edits}
        onSelect={(index) => {
          if (index !== activeIndex) setSelected(index)
        }}
      />
      <div
        className='lev-code__panel'
        role='tabpanel'
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${activeIndex}`}
        tabIndex={0}
      >

        <div className='lev-code__path'>src <span>›</span> {active.name}</div>

        <LevCodeEditor
          key={activeIndex}
          filename={active.name}
          contents={contents}
          typing={typing}
          focus={focus && !introPending && selected === null}
          focusAtEnd={typed && activeIndex === introIndex}
          caretLineNumber={caretLineNumber}
          onEdit={(value) => setEdits((previous) => ({ ...previous, [activeIndex]: value }))}
        />
      </div>
    </section>
  )
}
