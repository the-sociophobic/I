import Image from 'next/image'
import type { CSSProperties } from 'react'
import './LevFrog.sass'

type Props = {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export default function LevFrog({ top, right, bottom, left }: Props) {
  const offsets = {
    '--frog-top': top === undefined ? undefined : `${top}%`,
    '--frog-right': right === undefined ? undefined : `${right}%`,
    '--frog-bottom': bottom === undefined ? undefined : `${bottom}%`,
    '--frog-left': left === undefined ? undefined : `${left}%`,
  } as CSSProperties

  return (
    <Image
      className='lev-frog'
      src='/greenfrog.png'
      alt=''
      width={512}
      height={512}
      style={offsets}
      loading='eager'
      unoptimized
    />
  )
}
