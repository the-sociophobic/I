'use client'

import { createContext, useContext, useEffect, useState } from 'react'

import type { SiteLoadedProviderProps } from './Types'

const SiteLoadedContext = createContext(false)
const START_ON_FULL_LOAD = false

export const SiteLoadedProvider = ({ children }: SiteLoadedProviderProps) => {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const markLoaded = () => setLoaded(true)

    if (!START_ON_FULL_LOAD) {
      markLoaded()
      return
    }

    if (document.readyState === 'complete') {
      markLoaded()
      return
    }

    window.addEventListener('load', markLoaded, { once: true })
    return () => window.removeEventListener('load', markLoaded)
  }, [])

  return <SiteLoadedContext.Provider value={loaded}>{children}</SiteLoadedContext.Provider>
}

export const useSiteLoaded = () => {
  return useContext(SiteLoadedContext)
}
