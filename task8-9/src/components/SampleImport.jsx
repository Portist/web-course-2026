import { memo, useState } from 'react'

function SampleImport({ onImport }) {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleClick = async () => {
    setIsLoading(true)
    setMessage('')
    try {
      const count = await onImport()
      setMessage(`Добавлено задач: ${count}`)
    } catch {
      setMessage('Не удалось загрузить задачи. Проверьте подключение к интернету и попробуйте ещё раз.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="sample-import">
      <button className="button" type="button" onClick={handleClick} disabled={isLoading}>
        {isLoading ? 'Загрузка…' : 'Загрузить примеры задач'}
      </button>
      <p className="sample-import__message" role="status">
        {message}
      </p>
    </div>
  )
}

export default memo(SampleImport)
