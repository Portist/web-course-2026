const moneyFormatter = new Intl.NumberFormat('ru-BY', { style: 'currency', currency: 'BYN' })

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
