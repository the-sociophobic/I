import type { EditableCodeLine } from '../codeFiles'

export const getLineJoin = (
  lines: readonly EditableCodeLine[],
  row: number,
  column: number,
  direction: 'backward' | 'forward',
) => {
  const line = lines[row]
  if (typeof line !== 'string' || column !== (direction === 'backward' ? 0 : line.length)) return

  const adjacentRow = row + (direction === 'backward' ? -1 : 1)
  const adjacent = lines[adjacentRow]
  if (adjacent === undefined) return
  if (typeof adjacent !== 'string') {
    if (line !== '') return
    return {
      row,
      count: 1,
      replacement: [],
      caret: direction === 'backward' ? { row: adjacentRow, column: 1 } : { row, column: 0 },
    }
  }

  const backward = direction === 'backward'
  const firstRow = backward ? adjacentRow : row
  const firstLine = backward ? adjacent : line
  return {
    row: firstRow,
    count: 2,
    replacement: [firstLine + (backward ? line : adjacent)],
    caret: { row: firstRow, column: firstLine.length },
  }
}
