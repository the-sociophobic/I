import type { CodeCaret, EditableCodeLine } from '../codeFiles'

export const focusCodeCaret = (viewport: HTMLDivElement | null, lines: EditableCodeLine[], { row, column }: CodeCaret) => {
  const target = viewport?.querySelector<HTMLTextAreaElement | HTMLButtonElement>(
    `[data-row="${row}"][data-column="${typeof lines[row] === 'string' ? 0 : Number(column > 0)}"]`,
  )
  target?.focus({ preventScroll: true })
  if (target instanceof HTMLTextAreaElement) {
    const offset = Math.min(column, target.value.length)
    target.setSelectionRange(offset, offset)
  }

  if (!viewport || !target) return
  const rowElement = target.closest('.lev-code__row')
  if (!rowElement) return
  const rowBounds = rowElement.getBoundingClientRect()
  const viewportBounds = viewport.getBoundingClientRect()
  if (rowBounds.top < viewportBounds.top) viewport.scrollTop += rowBounds.top - viewportBounds.top
  else if (rowBounds.bottom > viewportBounds.bottom) viewport.scrollTop += rowBounds.bottom - viewportBounds.bottom
}

export const getFocusedCodeCaret = (viewport: HTMLDivElement | null) => {
  const target = document.activeElement
  if (!(target instanceof HTMLElement) || !viewport?.contains(target)) return null

  const row = Number(target.dataset.row)
  if (!Number.isInteger(row)) return null
  const column = target instanceof HTMLTextAreaElement ? target.selectionStart : Number(target.dataset.column)
  return { row, column }
}
