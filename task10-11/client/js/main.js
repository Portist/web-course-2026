import * as api from './api.js'
import {
  calculateSummary,
  filterCategoriesByType,
  todayIso,
  validateCategoryForm,
  validateFilters,
  validateTransactionForm,
} from './model.js'
import { EMPTY_FILTERS, loadSettings, saveSettings } from './storage.js'
import { createView } from './ui.js'

function createController(view) {
  const settings = loadSettings()
  const state = {
    categories: [],
    transactions: [],
    filters: settings.filters,
    theme: settings.theme ?? view.getPreferredTheme(),
    editingId: null,
    requestId: 0,
  }

  const saveUiSettings = () => saveSettings({ theme: state.theme, filters: state.filters })

  const hasActiveFilters = () => Object.values(state.filters).some((value) => value !== '')

  const renderFormCategories = (type, selectedId = '') => {
    view.renderFormCategories(filterCategoriesByType(state.categories, type), selectedId)
  }

  const renderFilters = () => {
    const categories = filterCategoriesByType(state.categories, state.filters.type)
    view.renderFilterCategories(categories, state.filters.category_id, state.filters.type === '')
    view.fillFilters(state.filters)
  }

  const renderTransactions = () => {
    view.renderTransactions(state.transactions, state.editingId, hasActiveFilters())
    view.renderSummary(calculateSummary(state.transactions))
  }

  const normalizeFilters = (filters) => {
    const categories = filterCategoriesByType(state.categories, filters.type)
    const hasCategory = categories.some((category) => String(category.id) === filters.category_id)
    return hasCategory ? filters : { ...filters, category_id: '' }
  }

  async function loadCategories() {
    try {
      state.categories = await api.getCategories()
    } catch (error) {
      view.showNotice(error.message, 'error')
    }
    state.filters = normalizeFilters(state.filters)
    renderFormCategories(view.getFormType())
    renderFilters()
  }

  async function loadTransactions() {
    state.requestId += 1
    const requestId = state.requestId
    view.renderLoading()
    try {
      const transactions = await api.getTransactions(state.filters)
      if (requestId === state.requestId) {
        state.transactions = transactions
        renderTransactions()
      }
    } catch (error) {
      if (requestId === state.requestId) {
        state.transactions = []
        view.renderLoadError()
        view.renderSummary(calculateSummary([]))
        view.showNotice(error.message, 'error')
      }
    }
  }

  function stopEditing() {
    state.editingId = null
    view.setEditMode(false)
    view.showFormError('')
    view.resetTransactionForm(todayIso())
    renderFormCategories(view.getFormType())
  }

  async function handleTransactionSubmit() {
    const { value, error } = validateTransactionForm(view.readTransactionForm())
    if (error) {
      view.showFormError(error)
      return
    }
    view.showFormError('')
    view.setFormBusy(true)
    try {
      if (state.editingId === null) {
        await api.createTransaction(value)
        view.showNotice('Операция добавлена', 'success')
      } else {
        await api.updateTransaction(state.editingId, value)
        view.showNotice('Изменения сохранены', 'success')
      }
      stopEditing()
      await loadTransactions()
    } catch (requestError) {
      view.showFormError(requestError.message)
    } finally {
      view.setFormBusy(false)
    }
  }

  function handleEdit(id) {
    const transaction = state.transactions.find((item) => item.id === id)
    if (!transaction) {
      return
    }
    state.editingId = id
    view.setFormType(transaction.type)
    renderFormCategories(transaction.type, String(transaction.category_id))
    view.fillTransactionForm(transaction)
    view.setEditMode(true)
    view.showFormError('')
    renderTransactions()
    view.focusForm()
  }

  function handleCancelEdit() {
    stopEditing()
    renderTransactions()
  }

  async function handleDelete(id) {
    const transaction = state.transactions.find((item) => item.id === id)
    if (!transaction || !view.confirmDelete(transaction)) {
      return
    }
    try {
      await api.deleteTransaction(id)
      if (state.editingId === id) {
        stopEditing()
      }
      view.showNotice('Операция удалена', 'success')
      await loadTransactions()
    } catch (error) {
      view.showNotice(error.message, 'error')
    }
  }

  async function handleCategorySubmit() {
    const { value, error } = validateCategoryForm(view.readCategoryForm(), state.categories)
    if (error) {
      view.showCategoryMessage(error, true)
      return
    }
    try {
      const category = await api.createCategory(value)
      state.categories = [...state.categories, category]
      view.resetCategoryForm()
      view.showCategoryMessage(`Категория «${category.name}» создана`, false)
      const formType = view.getFormType()
      const selectedId = category.type === formType ? String(category.id) : view.readTransactionForm().categoryId
      renderFormCategories(formType, selectedId)
      renderFilters()
    } catch (requestError) {
      view.showCategoryMessage(requestError.message, true)
    }
  }

  function handleFiltersChange() {
    const filters = normalizeFilters(view.readFilters())
    const error = validateFilters(filters)
    if (error) {
      view.showNotice(error, 'error')
      return
    }
    view.hideNotice()
    state.filters = filters
    saveUiSettings()
    renderFilters()
    loadTransactions()
  }

  function handleFiltersReset() {
    state.filters = { ...EMPTY_FILTERS }
    saveUiSettings()
    view.hideNotice()
    renderFilters()
    loadTransactions()
  }

  function handleThemeToggle() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'
    view.applyTheme(state.theme)
    saveUiSettings()
  }

  async function start() {
    view.applyTheme(state.theme)
    view.resetTransactionForm(todayIso())
    view.bindEvents({
      onThemeToggle: handleThemeToggle,
      onFormTypeChange: (type) => renderFormCategories(type),
      onTransactionSubmit: handleTransactionSubmit,
      onCancelEdit: handleCancelEdit,
      onCategorySubmit: handleCategorySubmit,
      onFiltersChange: handleFiltersChange,
      onFiltersReset: handleFiltersReset,
      onEdit: handleEdit,
      onDelete: handleDelete,
    })
    await loadCategories()
    await loadTransactions()
  }

  return { start }
}

createController(createView(document)).start()
