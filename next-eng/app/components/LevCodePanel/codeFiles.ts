export type ImageOrText = string
  | { type: 'img'; src: string; maxWidth?: string; speed?: number; appearPixelated?: boolean; duration?: number; imgRevealDelay?: number; loadAfterWindowLoad?: boolean }
  | { type: 'text'; text: string; speed?: number; delay?: number }
  | { type: 'button'; title: string; link?: string; newTab?: boolean }

export type EditableCodeLine = Exclude<ImageOrText, { type: 'text' }>
export type CodeCaret = { row: number; column: number }
export type CodeSnapshot = { contents: EditableCodeLine[]; caret: CodeCaret | null }
export type CodeFile = {
  name: string
  contents: ImageOrText[]
  speed?: number
}

export const normalizeCodeLines = (contents: readonly ImageOrText[]): ImageOrText[] =>
  contents.flatMap<ImageOrText>((line) => {
    if (typeof line === 'string') return line.split(/\r\n?|\n/)
    if (line.type === 'text') return line.text.split(/\r\n?|\n/).map((text) => ({ ...line, text }))
    return [line]
  })

export const getEditableCodeLines = (contents: readonly ImageOrText[]): EditableCodeLine[] =>
  normalizeCodeLines(contents).map((line) =>
    typeof line !== 'string' && line.type === 'text' ? line.text : line,)

export const getTypingMultipliers = (lines: readonly ImageOrText[], fileSpeed = 1): number[] =>
  lines.flatMap<number>((line) => {
    const stepCount = typeof line === 'string' ? line.length + 1 : line.type === 'text' ? line.text.length + 1 : 1
    const lineSpeed = typeof line === 'string' || line.type === 'button' ? 1 : line.speed ?? 1
    const speed = fileSpeed * lineSpeed
    const intervalMultiplier = Number.isFinite(speed) && speed > 0 ? 1 / speed : 1
    return Array.from({ length: stepCount }, () => intervalMultiplier)
  })

export const getTypingDelays = (lines: readonly ImageOrText[]): number[] =>
  lines.flatMap<number>((line) => {
    const text = typeof line === 'string' ? line : line.type === 'text' ? line.text : null
    const stepCount = text === null ? 1 : text.length + 1
    const delay = typeof line !== 'string' && line.type === 'text' && Number.isFinite(line.delay)
      ? Math.max(0, line.delay ?? 0)
      : 0
    return [delay, ...Array.from({ length: stepCount - 1 }, () => 0)]
  })

export const getTypedLines = (lines: readonly ImageOrText[], length: number): EditableCodeLine[] => {
  const visible: EditableCodeLine[] = []
  for (const line of lines) {
    if (typeof line !== 'string' && line.type !== 'text') {
      if (length < 1) break
      visible.push(line)
      length -= 1
      continue
    }

    const text = typeof line === 'string' ? line : line.text
    visible.push(text.slice(0, length))
    if (length <= text.length) break
    length -= text.length + 1
  }
  return visible
}

export const getIntroUndoSteps = (intro: readonly ImageOrText[]): CodeSnapshot[] => {
  const lines = getEditableCodeLines(intro)
  const ends = lines.flatMap<CodeCaret>((line, row) => {
    const lineStart = row > 0 ? [{ row, column: 0 }] : []
    const contentEnds = typeof line === 'string'
      ? Array.from(line.matchAll(/\S+/g), (word) => ({ row, column: word.index + word[0].length }))
      : [{ row, column: 1 }]
    return [...lineStart, ...contentEnds]
  })

  // The fully typed file already holds the final step.
  ends.pop()

  return [
    { contents: [], caret: { row: 0, column: 0 } },
    ...ends.map((caret) => {
      const line = lines[caret.row]
      const lastLine = caret.column === 0 ? '' : typeof line === 'string' ? line.slice(0, caret.column) : line
      return { contents: [...lines.slice(0, caret.row), lastLine], caret }
    }),
  ]
}
