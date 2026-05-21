import { useState, useEffect } from 'react'
import type { Dialect } from '@/types'

const STORAGE_KEY = 'vsl-tutor-settings'

interface Settings {
  dialect: Dialect
  soundEnabled: boolean
  activeProfileId: string | null
}

const DEFAULT: Settings = {
  dialect: 'southern',
  soundEnabled: true,
  activeProfileId: null,
}

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT
  } catch {
    return DEFAULT
  }
}

function save(s: Settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
}

// Simple singleton store using React state + localStorage
let _settings: Settings = load()
const _listeners = new Set<() => void>()

export function getSettings() {
  return _settings
}

export function updateSettings(patch: Partial<Settings>) {
  _settings = { ..._settings, ...patch }
  save(_settings)
  _listeners.forEach(fn => fn())
}

export function useSettings(): [Settings, (patch: Partial<Settings>) => void] {
  const [, forceRender] = useState(0)

  useEffect(() => {
    const listener = () => forceRender(n => n + 1)
    _listeners.add(listener)
    return () => { _listeners.delete(listener) }
  }, [])

  return [_settings, updateSettings]
}
