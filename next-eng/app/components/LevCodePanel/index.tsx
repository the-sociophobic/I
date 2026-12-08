'use client'

import { useId, useMemo, useState, type CSSProperties } from 'react'
import LevCodeTabs from './Tabs'
import LevCodeEditor from './Editor'
import { useCodeTyping } from './useCodeTyping'
import { useCodeHistory } from './useCodeHistory'
import { getEditableCodeLines, getTypedLines, getTypingDelays, getTypingMultipliers, normalizeCodeLines, type CodeFile } from './codeFiles'

import './index.sass'
import { Invisible } from '../Invisible'


type Props = {
  files: CodeFile[];
  initialTab?: number;
  caretLineNumber?: number;
  typed?: boolean;
  focus?: boolean;
  wrap?: boolean;
  height?: number;
  rowHeight?: number;
  fontSize?: number;
  className?: string;
  disableItemsEdit?: boolean;
}

export default function LevCodePanel({ files, initialTab = 0, caretLineNumber = 1, typed = false, focus = false, wrap = true, height, rowHeight, fontSize, className, disableItemsEdit = false }: Props) {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const tabs = files.slice(0, 3)
  const introIndex = tabs[initialTab] ? initialTab : 0
  const intro = useMemo(() => normalizeCodeLines(files[introIndex]?.contents ?? []), [files, introIndex])
  const multipliers = useMemo(() => getTypingMultipliers(intro), [intro])
  const delays = useMemo(() => getTypingDelays(intro), [intro])
  const typedLength = useCodeTyping(multipliers, delays, typed)
  const introPending = typed && typedLength < multipliers.length
  const introCompleted = typed && !introPending
  const { edits, edit, restore } = useCodeHistory(
    introCompleted && multipliers.length > 0 ? introIndex : null, intro, disableItemsEdit,
  )

  const activeIndex = selected !== null && tabs[selected] ? selected : introIndex
  const active = tabs[activeIndex]
  if (!active) return null

  const typing = introPending && activeIndex === introIndex
  const contents = typing
    ? getTypedLines(intro, typedLength)
    : edits[activeIndex] ?? getEditableCodeLines(active.contents)
  return (
    <section
      className={className ? `lev-code ${className}` : 'lev-code'}
      aria-label='Code preview'
      data-intro-complete={introCompleted}
      data-fixed-height={height !== undefined || rowHeight !== undefined}
      style={{
        '--code-editor-height': height !== undefined
          ? `calc(var(--row-height) * ${height})`
          : rowHeight === undefined ? undefined : `calc(var(--row-height) * ${rowHeight})`,
        '--code-font-size': fontSize === undefined ? undefined : `${fontSize}px`,
      } as CSSProperties}
    >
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
          wrap={wrap}
          disableItemsEdit={disableItemsEdit}
          focus={focus && !introPending && selected === null}
          focusAtEnd={typed && activeIndex === introIndex}
          caretLineNumber={caretLineNumber}
          onEdit={(value, caret) => edit(activeIndex, { contents, caret }, value)}
          onHistory={(direction, caret) => restore(activeIndex, direction, { contents, caret })}
        />
        <Invisible />
        <LevCodeEditor
          key={activeIndex}
          filename={active.name}
          contents={contents}
          typing={typing}
          wrap={wrap}
          disableItemsEdit={disableItemsEdit}
          focus={focus && !introPending && selected === null}
          focusAtEnd={typed && activeIndex === introIndex}
          caretLineNumber={caretLineNumber}
          onEdit={(value, caret) => edit(activeIndex, { contents, caret }, value)}
          onHistory={(direction, caret) => restore(activeIndex, direction, { contents, caret })}
        />
      </div>
    </section>
  )
}
