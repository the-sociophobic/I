import type { CodeFile } from '../codeFiles'

export type LevCodeTabsProps = {
  id: string
  tabs: CodeFile[]
  activeIndex: number
  onSelect: (index: number) => void
}
