'use client'

import { useId, useState } from 'react'
import { filterCategoriesByType, todayIso, validateTransactionForm } from '@/lib/client/finance'

function createInitialForm(initial) {
  return {
    type: initial?.type ?? 'expense',
    amount: initial ? String(initial.amount) : '',
    categoryId: initial ? String(initial.category_id) : '',
    date: initial?.date ?? todayIso(),
    comment: initial?.comment ?? '',
  }
}

export default function TransactionForm({ categories, initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => createInitialForm(initial))
  const [status, setStatus] = useState({ error: '', isBusy: false })
  const fieldId = useId()

  const availableCategories = filterCategoriesByType(categories, form.type)
  const categoryId = availableCategories.some((category) => String(category.id) === form.categoryId)
    ? form.categoryId
    : String(availableCategories[0]?.id ?? '')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const { value, error } = validateTransactionForm({ ...form, categoryId })
    if (error) {
      setStatus({ error, isBusy: false })
      return
    }
    setStatus({ error: '', isBusy: true })
    try {
      await onSubmit(value)
      setStatus({ error: '', isBusy: false })
    } catch (requestError) {
      setStatus({ error: requestError.message, isBusy: false })
    }
  }

  return (
    <form className="stack" onSubmit={handleSubmit} noValidate>
      <fieldset className="type-switch">
        <legend className="visually-hidden">Тип операции</legend>
        <label className="type-switch__option">
          <input type="radio" name="type" value="expense" checked={form.type === 'expense'} onChange={handleChange} />
          <span>Расход</span>
        </label>
        <label className="type-switch__option">
          <input type="radio" name="type" value="income" checked={form.type === 'income'} onChange={handleChange} />
          <span>Доход</span>
        </label>
      </fieldset>

      <label className="field-label" htmlFor={`${fieldId}-amount`}>
        Сумма, BYN
      </label>
      <input
        id={`${fieldId}-amount`}
        className="field"
        type="number"
        name="amount"
        min="0.01"
        step="0.01"
        inputMode="decimal"
        placeholder="0,00"
        value={form.amount}
        onChange={handleChange}
      />

      <label className="field-label" htmlFor={`${fieldId}-category`}>
        Категория
      </label>
      <select id={`${fieldId}-category`} className="field" name="categoryId" value={categoryId} onChange={handleChange}>
        {availableCategories.length > 0 ? (
          availableCategories.map((category) => (
            <option key={category.id} value={String(category.id)}>
              {category.name}
            </option>
          ))
        ) : (
          <option value="">Нет категорий этого типа — создайте свою</option>
        )}
      </select>

      <label className="field-label" htmlFor={`${fieldId}-date`}>
        Дата
      </label>
      <input
        id={`${fieldId}-date`}
        className="field"
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
      />

      <label className="field-label" htmlFor={`${fieldId}-comment`}>
        Комментарий
      </label>
      <input
        id={`${fieldId}-comment`}
        className="field"
        type="text"
        name="comment"
        maxLength={200}
        placeholder="Необязательно"
        value={form.comment}
        onChange={handleChange}
      />

      {status.error && (
        <p className="form-message form-message--error" role="alert">
          {status.error}
        </p>
      )}

      <div className="form-actions">
        <button className="button button--primary" type="submit" disabled={status.isBusy}>
          {status.isBusy ? 'Сохранение…' : submitLabel}
        </button>
        {onCancel && (
          <button className="button" type="button" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  )
}
