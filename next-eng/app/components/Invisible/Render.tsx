import type { FC } from 'react'

import type { InvisibleProps } from './Types'

import './Styles.sass'


export const Invisible: FC<InvisibleProps> = ({ children }) => {
  return (
    <div className='invisible' aria-hidden='true'>
      {children}
      <div className='invisible__overlay' />
    </div>
  )
}
