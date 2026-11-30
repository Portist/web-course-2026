export function isToday(timestamp) {
  return new Date(timestamp).toDateString() === new Date().toDateString()
}

export function formatDateTime(timestamp) {
  return new Date(timestamp).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
