import { filterCategoriesByType, TYPE_LABELS } from '@/lib/client/finance'

export default function Filters({ filters, categories, onChange, onReset }) {
  const categoryOptions = filterCategoriesByType(categories, filters.type)

  const handleChange = (event) => {
    onChange({ ...filters, [event.target.name]: event.target.value })
  }

  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()}>
      <label className="filters__field">
        <span className="field-label">Тип</span>
        <select className="field" name="type" value={filters.type} onChange={handleChange}>
          <option value="">Все</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
      </label>
      <label className="filters__field">
        <span className="field-label">Категория</span>
        <select className="field" name="category_id" value={filters.category_id} onChange={handleChange}>
          <option value="">Все</option>
          {categoryOptions.map((category) => (
            <option key={category.id} value={String(category.id)}>
              {filters.type ? category.name : `${category.name} (${TYPE_LABELS[category.type].toLowerCase()})`}
            </option>
          ))}
        </select>
      </label>
      <label className="filters__field">
        <span className="field-label">С даты</span>
        <input className="field" type="date" name="from" value={filters.from} onChange={handleChange} />
      </label>
      <label className="filters__field">
        <span className="field-label">По дату</span>
        <input className="field" type="date" name="to" value={filters.to} onChange={handleChange} />
      </label>
      <button className="button filters__reset" type="button" onClick={onReset}>
        Сбросить
      </button>
    </form>
  )
}
