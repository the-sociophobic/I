'use client'

import type { ReactNode } from 'react'
import { useSiteLoaded } from '../../SiteLoaded/Render'

import './Styles.sass'

export default function LevPanelReveal({ children }: { children: ReactNode }) {
  const loaded = useSiteLoaded()

  return <div className='lev__panel-wrap' data-loaded={loaded}>{children}</div>
}
