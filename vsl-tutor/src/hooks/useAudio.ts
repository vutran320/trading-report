import { useCallback, useRef } from 'react'
import { Howl } from 'howler'
import type { Dialect } from '@/types'

const cache = new Map<string, Howl>()

function getHowl(src: string): Howl {
  if (!cache.has(src)) {
    cache.set(src, new Howl({ src: [src], preload: true }))
  }
  return cache.get(src)!
}

export function useAudio() {
  const currentRef = useRef<Howl | null>(null)

  const play = useCallback((audioFile: string, dialect: Dialect = 'southern') => {
    currentRef.current?.stop()
    const path = `/audio/${dialect}/${audioFile}`
    const howl = getHowl(path)
    currentRef.current = howl
    howl.play()
  }, [])

  const stop = useCallback(() => {
    currentRef.current?.stop()
  }, [])

  return { play, stop }
}
