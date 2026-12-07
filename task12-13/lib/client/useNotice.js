import { useEffect, useState } from 'react'

const NOTICE_HIDE_DELAY = 3000

export function useNotice() {
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    if (notice?.kind !== 'success') {
      return undefined
    }
    const timerId = setTimeout(() => setNotice(null), NOTICE_HIDE_DELAY)
    return () => clearTimeout(timerId)
  }, [notice])

  return [notice, setNotice]
}
