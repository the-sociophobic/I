import type { ReactNode } from 'react'

type Offset = number | string

export type AbsolutePosProps = {
  top?: Offset
  left?: Offset
  bottom?: Offset
  right?: Offset
  className?: string
  children: ReactNode
}
