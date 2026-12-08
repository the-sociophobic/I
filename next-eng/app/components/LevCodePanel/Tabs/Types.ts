import type { CodeFile, EditableCodeLine } from '../codeFiles'

export type LevCodeTabsProps = {
  id: string
  tabs: CodeFile[]
  activeIndex: number
  edits: Record<number, EditableCodeLine[]>
  onSelect: (index: number) => void
}
