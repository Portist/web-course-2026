'use client'

import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Notice from '@/components/Notice'
import TransactionDetails from '@/components/TransactionDetails'
import TransactionForm from '@/components/TransactionForm'
import { deleteTransaction, getTransaction, updateTransaction } from '@/lib/client/api'
import { formatMoney } from '@/lib/client/format'
import { useCategories } from '@/lib/client/useCategories'
import { useNotice } from '@/lib/client/useNotice'

const NOT_FOUND_STATUSES = [400, 404]

export default function TransactionPage() {
  const { id } = useParams()
  const router = useRouter()
  const { categories, isLoaded: areCategoriesLoaded } = useCategories()
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState({ key: null, transaction: null, error: '', status: 0 })
  const [isEditing, setIsEditing] = useState(false)
  const [notice, setNotice] = useNotice()
  const requestKey = `${id}:${version}`

  useEffect(() => {
    let isActive = true
    async function load() {
      const key = `${id}:${version}`
      try {
        const transaction = await getTransaction(id)
        if (isActive) {
          setResult({ key, transaction, error: '', status: 200 })
        }
      } catch (error) {
        if (isActive) {
          setResult({ key, transaction: null, error: error.message, status: error.status })
        }
      }
    }
    load()
    return () => {
      isActive = false
    }
  }, [id, version])

  const isLoading = result.key !== requestKey
  const { transaction } = result

  const handleSave = async (value) => {
    await updateTransaction(transaction.id, value)
    setIsEditing(false)
    setNotice({ kind: 'success', message: 'Изменения сохранены' })
    setVersion((prev) => prev + 1)
  }

  const handleDelete = async () => {
    const question = `Удалить операцию «${transaction.category_name}» на ${formatMoney(transaction.amount)}?`
    if (!window.confirm(question)) {
      return
    }
    try {
      await deleteTransaction(transaction.id)
      router.push('/')
    } catch (error) {
      setNotice({ kind: 'error', message: error.message })
    }
  }

  const renderContent = () => {
    if (!transaction && isLoading) {
      return <p className="list-status">Загрузка операции…</p>
    }
    if (NOT_FOUND_STATUSES.includes(result.status)) {
      return (
        <div className="empty-state">
          <h1 className="panel__title">Операция не найдена</h1>
          <p>{result.error}</p>
        </div>
      )
    }
    if (!transaction) {
      return <Notice notice={{ kind: 'error', message: result.error }} />
    }
    if (isEditing) {
      return (
        <>
          <h1 className="panel__title">Редактирование операции</h1>
          <TransactionForm
            categories={categories}
            initial={transaction}
            submitLabel="Сохранить изменения"
            onSubmit={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        </>
      )
    }
    return (
      <>
        <h1 className="visually-hidden">Операция #{transaction.id}</h1>
        <TransactionDetails transaction={transaction} />
        <div className="form-actions">
          <button
            className="button button--primary"
            type="button"
            disabled={!areCategoriesLoaded}
            onClick={() => setIsEditing(true)}
          >
            Изменить
          </button>
          <button className="button button--danger-outline" type="button" onClick={handleDelete}>
            Удалить
          </button>
        </div>
      </>
    )
  }

  return (
    <div className="page page--details">
      <Link href="/" className="back-link">
        ← Ко всем операциям
      </Link>
      <Notice notice={notice} />
      <section className="panel">{renderContent()}</section>
    </div>
  )
}
