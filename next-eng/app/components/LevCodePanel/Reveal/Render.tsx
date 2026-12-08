'use client'

import { useSiteLoaded } from '../../SiteLoaded/Render'

import type { LevPanelRevealProps } from './'
import type { ReactNode } from 'react'

import './Styles.sass'

export default function LevPanelReveal({ children }: LevPanelRevealProps) {
  const loaded = useSiteLoaded()

  return <div className='lev__panel-wrap' data-loaded={loaded}>{children}</div>
}
