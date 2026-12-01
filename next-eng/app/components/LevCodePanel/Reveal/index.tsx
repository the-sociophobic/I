'use client'

import type { ReactNode } from 'react'
import { useSiteLoaded } from '../../SiteLoaded'

import './index.sass'


export default function LevPanelReveal({ children }: { children: ReactNode }) {
  const loaded = useSiteLoaded()

  return <div className='lev__panel-wrap' data-loaded={loaded}>
    {children}
  </div>
}
