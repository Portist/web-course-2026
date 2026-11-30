const TYPE_LABELS = { income: 'Доход', expense: 'Расход' }
const NOTICE_HIDE_DELAY = 3000

function createElement(tag, className, text) {
  const element = document.createElement(tag)
  if (className) {
    element.className = className
  }
  if (text !== undefined) {
    element.textContent = text
  }
  return element
}

function createOption(value, label) {
  const option = createElement('option', '', label)
  option.value = value
  return option
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

export function createView(root) {
  const byId = (id) => root.getElementById(id)
  const elements = {
    html: root.documentElement,
    themeToggle: byId('theme-toggle'),
    notice: byId('notice'),
    summaryIncome: byId('summary-income'),
    summaryExpense: byId('summary-expense'),
    summaryBalance: byId('summary-balance'),
    transactionForm: byId('transaction-form'),
    transactionFormTitle: byId('transaction-form-title'),
    amount: byId('amount'),
    category: byId('category'),
    date: byId('date'),
    comment: byId('comment'),
    transactionError: byId('transaction-form-error'),
    submit: byId('transaction-submit'),
    cancelEdit: byId('cancel-edit'),
    categoryForm: byId('category-form'),
    categoryName: byId('category-name'),
    categoryType: byId('category-type'),
    categoryMessage: byId('category-form-message'),
    filtersForm: byId('filters-form'),
    filterType: byId('filter-type'),
    filterCategory: byId('filter-category'),
    filterFrom: byId('filter-from'),
    filterTo: byId('filter-to'),
    filtersReset: byId('filters-reset'),
    status: byId('transactions-status'),
    list: byId('transactions-list'),
  }
  const moneyFormatter = new Intl.NumberFormat('ru-BY', { style: 'currency', currency: 'BYN' })
  const noticeState = { timerId: null }

  const formatMoney = (value) => moneyFormatter.format(value)
  const typeInputs = () => [...elements.transactionForm.querySelectorAll('input[name="type"]')]

  const showText = (element, text) => {
    element.textContent = text
    element.hidden = !text
  }

  const renderStatus = (text) => {
    elements.list.replaceChildren()
    showText(elements.status, text)
  }

  const createTransactionItem = (transaction, editingId) => {
    const item = createElement('li', `transaction transaction--${transaction.type}`)
    if (transaction.id === editingId) {
      item.classList.add('transaction--editing')
    }
    const main = createElement('div', 'transaction__main')
    main.append(createElement('span', 'transaction__category', transaction.category_name))
    if (transaction.comment) {
      main.append(createElement('span', 'transaction__comment', transaction.comment))
    }
    const date = createElement('time', 'transaction__date', formatDate(transaction.date))
    date.dateTime = transaction.date
    const sign = transaction.type === 'income' ? '+' : '−'
    const amount = createElement('span', 'transaction__amount', `${sign}${formatMoney(transaction.amount)}`)
    amount.prepend(createElement('span', 'visually-hidden', `${TYPE_LABELS[transaction.type]}: `))
    const actions = createElement('div', 'transaction__actions')
    const editButton = createElement('button', 'button button--quiet', 'Изменить')
    editButton.type = 'button'
    editButton.dataset.action = 'edit'
    editButton.dataset.id = transaction.id
    const deleteButton = createElement('button', 'button button--quiet button--danger', 'Удалить')
    deleteButton.type = 'button'
    deleteButton.dataset.action = 'delete'
    deleteButton.dataset.id = transaction.id
    actions.append(editButton, deleteButton)
    item.append(main, date, amount, actions)
    return item
  }

  return {
    getPreferredTheme() {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    },

    applyTheme(theme) {
      elements.html.dataset.theme = theme
      const isDark = theme === 'dark'
      elements.themeToggle.textContent = isDark ? 'Светлая тема' : 'Тёмная тема'
      elements.themeToggle.setAttribute('aria-pressed', String(isDark))
    },

    showNotice(message, kind) {
      clearTimeout(noticeState.timerId)
      elements.notice.className = `notice notice--${kind}`
      elements.notice.setAttribute('role', kind === 'error' ? 'alert' : 'status')
      showText(elements.notice, message)
      if (kind === 'success') {
        noticeState.timerId = setTimeout(() => showText(elements.notice, ''), NOTICE_HIDE_DELAY)
      }
    },

    hideNotice() {
      clearTimeout(noticeState.timerId)
      showText(elements.notice, '')
    },

    renderSummary({ income, expense, balance }) {
      elements.summaryIncome.textContent = formatMoney(income)
      elements.summaryExpense.textContent = formatMoney(expense)
      elements.summaryBalance.textContent = formatMoney(balance)
      elements.summaryBalance.classList.toggle('is-negative', balance < 0)
    },

    renderFormCategories(categories, selectedId) {
      const options = categories.length > 0
        ? categories.map((category) => createOption(String(category.id), category.name))
        : [createOption('', 'Нет категорий этого типа — создайте свою')]
      elements.category.replaceChildren(...options)
      elements.category.value = categories.some((category) => String(category.id) === selectedId)
        ? selectedId
        : elements.category.options[0].value
    },

    renderFilterCategories(categories, selectedId, withTypeLabel) {
      const options = categories.map((category) =>
        createOption(String(category.id), withTypeLabel ? `${category.name} (${TYPE_LABELS[category.type].toLowerCase()})` : category.name),
      )
      elements.filterCategory.replaceChildren(createOption('', 'Все'), ...options)
      elements.filterCategory.value = selectedId
    },

    getFormType() {
      return typeInputs().find((input) => input.checked).value
    },

    setFormType(type) {
      typeInputs().forEach((input) => {
        input.checked = input.value === type
      })
    },

    readTransactionForm() {
      return {
        amount: elements.amount.value,
        categoryId: elements.category.value,
        date: elements.date.value,
        comment: elements.comment.value,
      }
    },

    fillTransactionForm(transaction) {
      elements.amount.value = String(transaction.amount)
      elements.date.value = transaction.date
      elements.comment.value = transaction.comment ?? ''
    },

    resetTransactionForm(date) {
      elements.transactionForm.reset()
      elements.date.value = date
    },

    setEditMode(isEditing) {
      elements.transactionFormTitle.textContent = isEditing ? 'Редактирование операции' : 'Новая операция'
      elements.submit.textContent = isEditing ? 'Сохранить изменения' : 'Добавить операцию'
      elements.cancelEdit.hidden = !isEditing
    },

    setFormBusy(isBusy) {
      elements.submit.disabled = isBusy
    },

    showFormError(message) {
      showText(elements.transactionError, message)
    },

    focusForm() {
      elements.transactionForm.scrollIntoView({ behavior: 'smooth', block: 'start' })
      elements.amount.focus({ preventScroll: true })
    },

    readCategoryForm() {
      return { name: elements.categoryName.value, type: elements.categoryType.value }
    },

    resetCategoryForm() {
      elements.categoryForm.reset()
    },

    showCategoryMessage(message, isError) {
      elements.categoryMessage.classList.toggle('form-message--error', isError)
      showText(elements.categoryMessage, message)
    },

    readFilters() {
      return {
        type: elements.filterType.value,
        category_id: elements.filterCategory.value,
        from: elements.filterFrom.value,
        to: elements.filterTo.value,
      }
    },

    fillFilters(filters) {
      elements.filterType.value = filters.type
      elements.filterCategory.value = filters.category_id
      elements.filterFrom.value = filters.from
      elements.filterTo.value = filters.to
    },

    renderLoading() {
      renderStatus('Загрузка операций…')
    },

    renderLoadError() {
      renderStatus('Не удалось загрузить операции.')
    },

    renderTransactions(transactions, editingId, hasFilters) {
      if (transactions.length === 0) {
        renderStatus(hasFilters ? 'Нет операций по выбранным фильтрам.' : 'Операций пока нет. Добавьте первую с помощью формы.')
        return
      }
      showText(elements.status, '')
      elements.list.replaceChildren(...transactions.map((transaction) => createTransactionItem(transaction, editingId)))
    },

    confirmDelete(transaction) {
      return window.confirm(`Удалить операцию «${transaction.category_name}» на ${formatMoney(transaction.amount)}?`)
    },

    bindEvents(handlers) {
      elements.themeToggle.addEventListener('click', handlers.onThemeToggle)
      elements.transactionForm.addEventListener('change', (event) => {
        if (event.target.name === 'type') {
          handlers.onFormTypeChange(event.target.value)
        }
      })
      elements.transactionForm.addEventListener('submit', (event) => {
        event.preventDefault()
        handlers.onTransactionSubmit()
      })
      elements.cancelEdit.addEventListener('click', handlers.onCancelEdit)
      elements.categoryForm.addEventListener('submit', (event) => {
        event.preventDefault()
        handlers.onCategorySubmit()
      })
      elements.filtersForm.addEventListener('change', handlers.onFiltersChange)
      elements.filtersReset.addEventListener('click', handlers.onFiltersReset)
      elements.list.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]')
        if (!button) {
          return
        }
        const id = Number(button.dataset.id)
        if (button.dataset.action === 'edit') {
          handlers.onEdit(id)
        }
        if (button.dataset.action === 'delete') {
          handlers.onDelete(id)
        }
      })
    },
  }
}
