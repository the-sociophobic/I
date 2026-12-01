import { useLayoutEffect, useRef, useState } from 'react'

import { getIntroUndoSteps, type CodeSnapshot, type EditableCodeLine, type ImageOrText } from './codeFiles'

type History = {
  undo: CodeSnapshot[];
  redo: CodeSnapshot[];
}

const countItems = (contents: EditableCodeLine[]) => contents.filter((line) => typeof line !== 'string').length

export const useCodeHistory = (completedIntroIndex: number | null, intro: readonly ImageOrText[], disableItemsEdit: boolean) => {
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
    const snapshot = history?.[direction].at(-1)
    if (!history || !snapshot) return undefined
    if (disableItemsEdit && countItems(snapshot.contents) < countItems(current.contents)) return undefined

    history[direction].pop()

    const reverse = direction === 'undo' ? 'redo' : 'undo'
    history[reverse].push(current)
    setEdits((previous) => ({ ...previous, [index]: snapshot.contents }))
    return snapshot.caret
  }

  return { edits, edit, restore }
}
