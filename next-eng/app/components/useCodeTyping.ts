import { useEffect, useState } from 'react'

import { useSiteLoaded } from './SiteLoaded'


const CHARS_PER_SEC = 14
const SPEED_RANDOMNESS = 75
const REVEAL_DURATION_MS = 200
const TYPING_PAUSE_MS = 300


export const useCodeTyping = (intro: string, enabled: boolean) => {
  const loaded = useSiteLoaded()
  const [typedLength, setTypedLength] = useState(0)

  useEffect(() => {
    if (!enabled || !loaded || !intro) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const baseInterval = 1000 / CHARS_PER_SEC
    const randomInterval = baseInterval * SPEED_RANDOMNESS / 100
    let length = 0
    let timer: number

    const typeNextCharacter = () => {
      length = reducedMotion ? intro.length : length + 1
      setTypedLength(length)

      if (length < intro.length) {
        const interval = baseInterval + Math.random() * randomInterval
        timer = window.setTimeout(typeNextCharacter, interval)
      }
    }

    timer = window.setTimeout(typeNextCharacter, reducedMotion ? 0 : REVEAL_DURATION_MS + TYPING_PAUSE_MS)
    return () => window.clearTimeout(timer)
  }, [enabled, intro, loaded])

  return typedLength
}
