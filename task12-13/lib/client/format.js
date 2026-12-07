const moneyFormatter = new Intl.NumberFormat('ru-BY', { style: 'currency', currency: 'BYN' })
const longDateFormatter = new Intl.DateTimeFormat('ru-BY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export function formatMoney(value) {
  return moneyFormatter.format(value)
}

export function formatSignedMoney(amount, type) {
  return `${type === 'income' ? '+' : '−'}${formatMoney(amount)}`
}

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

export function formatLongDate(isoDate) {
  return longDateFormatter.format(new Date(`${isoDate}T00:00:00Z`))
}
