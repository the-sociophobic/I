'use client'

import { useSiteLoaded } from '../../SiteLoaded/Render'
import type { CSSProperties } from 'react'

import type { LevPanelRevealProps } from './'

import './Styles.sass'

export const LevPanelReveal = ({
  children,
  padding,
}: LevPanelRevealProps) => {
  const loaded = useSiteLoaded()

  return (
    <div
      className='lev__panel-wrap'
      data-loaded={loaded}
      style={{ '--reveal-padding': padding } as CSSProperties}
    >
      {children}
    </div>
  )
}
