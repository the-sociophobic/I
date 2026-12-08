import type { ReactNode } from 'react'

import './Styles.sass'

type Offset = number | string

type Props = {
  top?: Offset;
  left?: Offset;
  bottom?: Offset;
  right?: Offset;
  className?: string;
  children: ReactNode;
}

const toOffset = (offset: Offset | undefined) => typeof offset === 'number' ? `${offset}%` : offset

export default function AbsolutePos({ top, left, bottom, right, className, children }: Props) {
  return (
    <div
      className={className ? `absolute-pos ${className}` : 'absolute-pos'}
      style={{ top: toOffset(top), left: toOffset(left), bottom: toOffset(bottom), right: toOffset(right) }}
    >
      {children}
    </div>
  )
}
