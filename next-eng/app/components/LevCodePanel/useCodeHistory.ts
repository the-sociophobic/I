import { useLayoutEffect, useRef, useState } from 'react'

import { getIntroUndoSteps, type CodeSnapshot, type EditableCodeLine, type ImageOrText } from './codeFiles'

type History = {
  undo: CodeSnapshot[];
  redo: CodeSnapshot[];
}

export const useCodeHistory = (completedIntroIndex: number | null, intro: readonly ImageOrText[]) => {
  const [edits, setEdits] = useState<Record<number, EditableCodeLine[]>>({})
  const histories = useRef<Record<number, History>>({})

  useLayoutEffect(() => {
    if (completedIntroIndex === null || histories.current[completedIntroIndex]) return

    histories.current[completedIntroIndex] = {
      undo: getIntroUndoSteps(intro),
      redo: [],
    }
  }, [completedIntroIndex, intro])

  const edit = (index: number, previous: CodeSnapshot, contents: EditableCodeLine[]) => {
    const history = (histories.current[index] ??= { undo: [], redo: [] })
    history.undo.push(previous)
    history.redo.length = 0
    setEdits((current) => ({ ...current, [index]: contents }))
  }

  const restore = (index: number, direction: keyof History, current: CodeSnapshot) => {
    const history = histories.current[index]
    const snapshot = history?.[direction].pop()
    if (!history || !snapshot) return undefined

    const reverse = direction === 'undo' ? 'redo' : 'undo'
    history[reverse].push(current)
    setEdits((previous) => ({ ...previous, [index]: snapshot.contents }))
    return snapshot.caret
  }

  return { edits, edit, restore }
}
