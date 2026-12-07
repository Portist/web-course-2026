'use client'

import { useEffect } from 'react'
import { updateSettings, useSettings } from '@/lib/client/settings'

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const { theme } = useSettings()

  useEffect(() => {
    const root = document.documentElement
    if (theme) {
      root.dataset.theme = theme
    } else {
      delete root.dataset.theme
    }
  }, [theme])

  const handleClick = () => {
    const currentTheme = theme ?? getSystemTheme()
    updateSettings({ theme: currentTheme === 'dark' ? 'light' : 'dark' })
  }

  return (
    <button className="button button--quiet theme-toggle" type="button" onClick={handleClick}>
      Сменить тему
    </button>
  )
}
