const STORAGE_KEY = 'zen-money:settings'
const THEMES = ['light', 'dark']

export const EMPTY_FILTERS = Object.freeze({ type: '', category_id: '', from: '', to: '' })

function sanitizeFilters(filters) {
  return Object.fromEntries(
    Object.keys(EMPTY_FILTERS).map((key) => [key, typeof filters?.[key] === 'string' ? filters[key] : '']),
  )
}

export function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return {
      theme: THEMES.includes(saved?.theme) ? saved.theme : null,
      filters: sanitizeFilters(saved?.filters),
    }
  } catch {
    return { theme: null, filters: { ...EMPTY_FILTERS } }
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (error) {
    console.error('Не удалось сохранить настройки интерфейса', error)
  }
}
