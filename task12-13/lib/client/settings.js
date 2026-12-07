import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'zen-money-next:settings'
const THEMES = ['light', 'dark']

export const EMPTY_FILTERS = Object.freeze({ type: '', category_id: '', from: '', to: '' })

const DEFAULT_SETTINGS = Object.freeze({ theme: null, filters: EMPTY_FILTERS })

function sanitizeFilters(filters) {
  return Object.fromEntries(
    Object.keys(EMPTY_FILTERS).map((key) => [key, typeof filters?.[key] === 'string' ? filters[key] : '']),
  )
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return {
      theme: THEMES.includes(saved?.theme) ? saved.theme : null,
      filters: sanitizeFilters(saved?.filters),
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (error) {
    console.error('Не удалось сохранить настройки интерфейса', error)
  }
}

function createSettingsStore() {
  const listeners = new Set()
  const state = { settings: null }

  const notify = () => listeners.forEach((listener) => listener())

  const getSnapshot = () => {
    if (state.settings === null) {
      state.settings = loadSettings()
    }
    return state.settings
  }

  const subscribe = (listener) => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        state.settings = loadSettings()
        notify()
      }
    }
    listeners.add(listener)
    window.addEventListener('storage', handleStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', handleStorage)
    }
  }

  const update = (changes) => {
    state.settings = { ...getSnapshot(), ...changes }
    saveSettings(state.settings)
    notify()
  }

  return { getSnapshot, getServerSnapshot: () => DEFAULT_SETTINGS, subscribe, update }
}

const settingsStore = createSettingsStore()

export function useSettings() {
  return useSyncExternalStore(settingsStore.subscribe, settingsStore.getSnapshot, settingsStore.getServerSnapshot)
}

export function updateSettings(changes) {
  settingsStore.update(changes)
}
