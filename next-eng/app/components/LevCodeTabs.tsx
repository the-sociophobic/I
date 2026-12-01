import type { CodeFile } from './LevCodePanel'

type Props = {
  id: string;
  tabs: CodeFile[];
  activeIndex: number;
  edits: Record<number, string>;
  onSelect: (index: number) => void;
}

export default function LevCodeTabs({ id, tabs, activeIndex, edits, onSelect }: Props) {
  return (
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
            onSelect(index)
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
            onSelect(next)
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
  )
}
