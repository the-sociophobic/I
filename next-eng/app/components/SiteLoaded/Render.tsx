'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

import type { SiteLoadedProviderProps } from './Types'

const SiteLoadedContext = createContext(false)

export function SiteLoadedProvider({ children }: SiteLoadedProviderProps) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const markLoaded = () => setLoaded(true)

    if (document.readyState === 'complete') {
      markLoaded()
      return
    }

    window.addEventListener('load', markLoaded, { once: true })
    return () => window.removeEventListener('load', markLoaded)
  }, [])

  return <SiteLoadedContext.Provider value={loaded}>{children}</SiteLoadedContext.Provider>
}

export function useSiteLoaded() {
  return useContext(SiteLoadedContext)
}
