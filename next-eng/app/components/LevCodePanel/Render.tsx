'use client'

import { useId, useState, type CSSProperties } from 'react'

import { LevCodeEditor } from './Editor'
import { LevCodeTabs } from './Tabs'
import type { LevCodePanelProps } from './'
import { Invisible } from '../Invisible'

import './Styles.sass'


export const LevCodePanel = ({
  files,
  initialTab = 0,
  caretLineNumber = 1,
  typed = false,
  focus = false,
  wrap = true,
  height,
  rowHeight,
  fontSize,
  fontSizeMobile,
  className,
  disableItemsEdit = false
}: LevCodePanelProps) => {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const tabs = files.slice(0, 3)
  const introIndex = tabs[initialTab] ? initialTab : 0

  const activeIndex = selected !== null && tabs[selected] ? selected : introIndex
  const active = tabs[activeIndex]
  if (!active) return null

  return (
    <section
      className={className ? `lev-code ${className}` : 'lev-code'}
      aria-label='Code preview'
      data-fixed-height={height !== undefined || rowHeight !== undefined}
      style={{
        '--code-editor-height': height !== undefined
          ? `calc(var(--row-height) * ${height})`
          : rowHeight === undefined ? undefined : `calc(var(--row-height) * ${rowHeight})`,
        '--code-font-size': fontSize === undefined ? undefined : `${fontSize}px`,
        '--code-font-size-mobile': fontSizeMobile === undefined ? undefined : `${fontSizeMobile}px`,
      } as CSSProperties}
    >
      <LevCodeTabs
        id={id}
        tabs={tabs}
        activeIndex={activeIndex}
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

        {tabs.map((file, index) => (
          <div key={index} className='position-relative' hidden={index !== activeIndex}>
            <LevCodeEditor
              className='position-absolute top-0 start-0 w-100'
              filename={file.name}
              contents={file.contents}
              speed={file.speed}
              typed={typed && index === introIndex}
              active={index === activeIndex}
              wrap={wrap}
              disableItemsEdit={disableItemsEdit}
              focus={focus && selected === null}
              focusAtEnd={typed && index === introIndex}
              caretLineNumber={caretLineNumber}
            />
            <Invisible>
              <LevCodeEditor
                filename={file.name}
                contents={file.contents}
                speed={file.speed}
                typed={false}
                active={index === activeIndex}
                wrap={wrap}
                disableItemsEdit={true}
                focus={false}
                focusAtEnd={typed && index === introIndex}
                caretLineNumber={caretLineNumber}
              />
            </Invisible>
          </div>
        ))}
      </div>
    </section>
  )
}
