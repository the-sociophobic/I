import { useEffect, useRef, useState } from 'react'

const FIRST_SHOWN_BOTTOM_INSET = .25
const MIN_VISIBLE_FRACTION = .001

export const useFirstShown = (enabled = true) => {
  const ref = useRef<HTMLDivElement>(null)
  const [firstShown, setFirstShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element || firstShown) return

    let observer: IntersectionObserver | undefined
    const observe = () => {
      observer?.disconnect()
      const bottomInset = document.documentElement.clientHeight * FIRST_SHOWN_BOTTOM_INSET
      observer = new IntersectionObserver(([entry], currentObserver) => {
        if (entry.intersectionRatio < MIN_VISIBLE_FRACTION || currentObserver !== observer) return
        currentObserver.disconnect()
        setFirstShown(true)
      }, { rootMargin: `0px 0px -${bottomInset}px 0px`, threshold: MIN_VISIBLE_FRACTION })
      observer.observe(element)
    }

    observe()
    window.addEventListener('resize', observe)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observe)
    }
  }, [enabled, firstShown])

  return { ref, firstShown }
}
