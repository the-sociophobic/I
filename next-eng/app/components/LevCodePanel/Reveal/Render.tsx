'use client'

import { useSiteLoaded } from '../../SiteLoaded/Render'

import type { LevPanelRevealProps } from './'

import './Styles.sass'

export const LevPanelReveal = ({ children }: LevPanelRevealProps) => {
  const loaded = useSiteLoaded()

  return <div className='lev__panel-wrap' data-loaded={loaded}>{children}</div>
}
