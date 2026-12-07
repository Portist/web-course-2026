'use client'

import { useRouter } from 'next/navigation'
import CategoryForm from '@/components/CategoryForm'
import Notice from '@/components/Notice'
import TransactionForm from '@/components/TransactionForm'
import { createTransaction } from '@/lib/client/api'
import { useCategories } from '@/lib/client/useCategories'

export default function AddPage() {
  const router = useRouter()
  const { categories, isLoaded, error, addCategory } = useCategories()

  const handleCreate = async (value) => {
    await createTransaction(value)
    router.push('/')
  }

  return (
    <div className="page page--add">
      <section className="panel" aria-labelledby="add-title">
        <h1 id="add-title" className="panel__title">
          Новая операция
        </h1>
        <Notice notice={error ? { kind: 'error', message: error } : null} />
        {isLoaded ? (
          <TransactionForm categories={categories} submitLabel="Добавить операцию" onSubmit={handleCreate} />
        ) : (
          <p className="list-status">Загрузка категорий…</p>
        )}
      </section>
      <section className="panel" aria-labelledby="category-title">
        <h2 id="category-title" className="panel__title">
          Своя категория
        </h2>
        <CategoryForm categories={categories} onCreated={addCategory} />
      </section>
    </div>
  )
}
