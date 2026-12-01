import { useEffect, useRef, useState } from 'react'

const FIRST_SHOWN_BOTTOM_INSET = .25

export const useFirstShown = (enabled = true) => {
  const ref = useRef<HTMLElement>(null)
  const [firstShown, setFirstShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element || firstShown) return

    let observer: IntersectionObserver | undefined
    const observe = () => {
      observer?.disconnect()
      const bottomInset = document.documentElement.clientHeight * FIRST_SHOWN_BOTTOM_INSET
      observer = new IntersectionObserver(([entry], currentObserver) => {
        if (!entry.isIntersecting || currentObserver !== observer) return
        currentObserver.disconnect()
        setFirstShown(true)
      }, { rootMargin: `0px 0px -${bottomInset}px 0px` })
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
