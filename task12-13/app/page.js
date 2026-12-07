'use client'

import { useEffect, useMemo, useState } from 'react'
import Filters from '@/components/Filters'
import Notice from '@/components/Notice'
import Summary from '@/components/Summary'
import TransactionList from '@/components/TransactionList'
import { deleteTransaction, getTransactions, updateTransaction } from '@/lib/client/api'
import { calculateSummary, normalizeFilters, validateFilters } from '@/lib/client/finance'
import { formatMoney } from '@/lib/client/format'
import { EMPTY_FILTERS, updateSettings, useSettings } from '@/lib/client/settings'
import { useCategories } from '@/lib/client/useCategories'
import { useNotice } from '@/lib/client/useNotice'

export default function HomePage() {
  const { filters } = useSettings()
  const { categories, error: categoriesError } = useCategories()
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState({ filters: null, version: -1, transactions: [], error: '' })
  const [editingId, setEditingId] = useState(null)
  const [notice, setNotice] = useNotice()

  useEffect(() => {
    let isActive = true
    async function load() {
      try {
        const transactions = await getTransactions(filters)
        if (isActive) {
          setResult({ filters, version, transactions, error: '' })
        }
      } catch (error) {
        if (isActive) {
          setResult({ filters, version, transactions: [], error: error.message })
        }
      }
    }
    load()
    return () => {
      isActive = false
    }
  }, [filters, version])

  const isLoading = result.filters !== filters || result.version !== version
  const summary = useMemo(() => calculateSummary(result.transactions), [result.transactions])
  const hasFilters = Object.values(filters).some((value) => value !== '')
  const loadError = result.error || categoriesError
  const emptyText = hasFilters ? 'Нет операций по выбранным фильтрам.' : 'Операций пока нет. Добавьте первую на странице «Добавить».'

  const reload = () => setVersion((prev) => prev + 1)

  const handleFiltersChange = (nextFilters) => {
    const normalized = normalizeFilters(nextFilters, categories)
    const error = validateFilters(normalized)
    if (error) {
      setNotice({ kind: 'error', message: error })
      return
    }
    setNotice(null)
    updateSettings({ filters: normalized })
  }

  const handleFiltersReset = () => {
    setNotice(null)
    updateSettings({ filters: EMPTY_FILTERS })
  }

  const handleSave = async (id, value) => {
    await updateTransaction(id, value)
    setEditingId(null)
    setNotice({ kind: 'success', message: 'Изменения сохранены' })
    reload()
  }

  const handleDelete = async (transaction) => {
    const question = `Удалить операцию «${transaction.category_name}» на ${formatMoney(transaction.amount)}?`
    if (!window.confirm(question)) {
      return
    }
    try {
      await deleteTransaction(transaction.id)
      if (editingId === transaction.id) {
        setEditingId(null)
      }
      setNotice({ kind: 'success', message: 'Операция удалена' })
      reload()
    } catch (error) {
      setNotice({ kind: 'error', message: error.message })
    }
  }

  return (
    <div className="page page--home">
      <Notice notice={loadError ? { kind: 'error', message: loadError } : null} />
      <Notice notice={notice} />
      <Summary income={summary.income} expense={summary.expense} balance={summary.balance} />
      <section className="panel" aria-labelledby="operations-title">
        <h1 id="operations-title" className="panel__title">
          Операции
        </h1>
        <Filters filters={filters} categories={categories} onChange={handleFiltersChange} onReset={handleFiltersReset} />
        <TransactionList
          transactions={result.transactions}
          categories={categories}
          editingId={editingId}
          isLoading={isLoading}
          emptyText={loadError ? 'Не удалось загрузить операции.' : emptyText}
          onEdit={setEditingId}
          onCancelEdit={() => setEditingId(null)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      </section>
    </div>
  )
}
