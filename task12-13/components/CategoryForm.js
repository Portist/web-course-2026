'use client'

import { useId, useState } from 'react'
import { createCategory } from '@/lib/client/api'
import { validateCategoryForm } from '@/lib/client/finance'

export default function CategoryForm({ categories, onCreated }) {
  const [form, setForm] = useState({ name: '', type: 'expense' })
  const [message, setMessage] = useState({ text: '', isError: false })
  const [isBusy, setIsBusy] = useState(false)
  const fieldId = useId()

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const { value, error } = validateCategoryForm(form, categories)
    if (error) {
      setMessage({ text: error, isError: true })
      return
    }
    setIsBusy(true)
    try {
      const category = await createCategory(value)
      onCreated(category)
      setForm((prev) => ({ ...prev, name: '' }))
      setMessage({ text: `Категория «${category.name}» создана`, isError: false })
    } catch (requestError) {
      setMessage({ text: requestError.message, isError: true })
    } finally {
      setIsBusy(false)
    }
  }

  return (
    <form className="category-form" onSubmit={handleSubmit} noValidate>
      <label className="visually-hidden" htmlFor={`${fieldId}-name`}>
        Название категории
      </label>
      <input
        id={`${fieldId}-name`}
        className="field category-form__name"
        type="text"
        name="name"
        maxLength={50}
        placeholder="Например, «Кафе»"
        value={form.name}
        onChange={handleChange}
      />
      <label className="visually-hidden" htmlFor={`${fieldId}-type`}>
        Тип категории
      </label>
      <select id={`${fieldId}-type`} className="field" name="type" value={form.type} onChange={handleChange}>
        <option value="expense">Расход</option>
        <option value="income">Доход</option>
      </select>
      <button className="button" type="submit" disabled={isBusy}>
        Создать
      </button>
      {message.text && (
        <p
          className={message.isError ? 'form-message form-message--error category-form__message' : 'form-message category-form__message'}
          role={message.isError ? 'alert' : 'status'}
        >
          {message.text}
        </p>
      )}
    </form>
  )
}
