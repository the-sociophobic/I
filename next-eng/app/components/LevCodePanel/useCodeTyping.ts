import { useEffect, useState } from 'react'

import { useSiteLoaded } from '../SiteLoaded/Render'


const CHARS_PER_SEC = 14
const SPEED_RANDOMNESS = 75
const REVEAL_DURATION_MS = 200
const TYPING_PAUSE_MS = 300


export const useCodeTyping = (multipliers: readonly number[], delays: readonly number[], enabled: boolean) => {
  const loaded = useSiteLoaded()
  const [typedLength, setTypedLength] = useState(0)

  useEffect(() => {
    const lengthToType = multipliers.length
    if (!enabled || !loaded || !lengthToType) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const baseInterval = 1000 / CHARS_PER_SEC
    const randomInterval = baseInterval * SPEED_RANDOMNESS / 100
    let length = 0
    let timer: number

    const intervalForStep = (step: number) => delays[step] + (baseInterval + Math.random() * randomInterval) * multipliers[step]

    const typeNextCharacter = () => {
      length = reducedMotion ? lengthToType : length + 1
      setTypedLength(length)

      if (length < lengthToType) {
        timer = window.setTimeout(typeNextCharacter, intervalForStep(length))
      }
    }

    const initialDelay = REVEAL_DURATION_MS + TYPING_PAUSE_MS
    const firstInterval = multipliers[0] === 1 ? 0 : intervalForStep(0)
    timer = window.setTimeout(typeNextCharacter, reducedMotion ? 0 : initialDelay + firstInterval)
    return () => window.clearTimeout(timer)
  }, [delays, enabled, multipliers, loaded])

  return typedLength
}
