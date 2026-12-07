import { useCallback, useEffect, useState } from 'react'
import { getCategories } from '@/lib/client/api'

export function useCategories() {
  const [state, setState] = useState({ categories: [], isLoaded: false, error: '' })

  useEffect(() => {
    let isActive = true
    async function load() {
      try {
        const categories = await getCategories()
        if (isActive) {
          setState({ categories, isLoaded: true, error: '' })
        }
      } catch (error) {
        if (isActive) {
          setState({ categories: [], isLoaded: true, error: error.message })
        }
      }
    }
    load()
    return () => {
      isActive = false
    }
  }, [])

  const addCategory = useCallback((category) => {
    setState((prev) => ({ ...prev, categories: [...prev.categories, category] }))
  }, [])

  return { ...state, addCategory }
}
