import type { ReactNode } from 'react'
import type { AbsolutePosProps } from './Types'

import './Styles.sass'

const toOffset = (offset: AbsolutePosProps['top']) => typeof offset === 'number' ? `${offset}%` : offset

export default function AbsolutePos({ top, left, bottom, right, className, children }: AbsolutePosProps) {
  return (
    <div
      className={className ? `absolute-pos ${className}` : 'absolute-pos'}
      style={{ top: toOffset(top), left: toOffset(left), bottom: toOffset(bottom), right: toOffset(right) }}
    >
      {children}
    </div>
  )
}
