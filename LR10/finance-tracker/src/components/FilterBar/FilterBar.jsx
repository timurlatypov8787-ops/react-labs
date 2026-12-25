import styles from './FilterBar.module.css';

export default function FilterBar({ filters, onChange, categories, rangeError }) {
  const update = (field, value) => onChange((current) => ({ ...current, [field]: value }));

  return (
    <section className={styles.filters} aria-label="Фильтры операций">
      <label className={styles.search}>
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={filters.query}
          onChange={(event) => update('query', event.target.value)}
          placeholder="Поиск по названию или заметке"
          aria-label="Поиск по названию или заметке"
        />
      </label>
      <select aria-label="Тип операции" value={filters.type} onChange={(event) => update('type', event.target.value)}>
        <option value="all">Все типы</option>
        <option value="income">Доходы</option>
        <option value="expense">Расходы</option>
      </select>
      <select aria-label="Категория" value={filters.category} onChange={(event) => update('category', event.target.value)}>
        <option value="all">Все категории</option>
        {categories.map((category) => <option key={category} value={category}>{category}</option>)}
      </select>
      <select aria-label="Статус" value={filters.status} onChange={(event) => update('status', event.target.value)}>
        <option value="all">Любой статус</option>
        <option value="completed">Проведена</option>
        <option value="planned">Запланирована</option>
      </select>
      <div className={styles.range}>
        <input aria-label="Сумма от" type="number" min="0" placeholder="От ₽" value={filters.min} onChange={(event) => update('min', event.target.value)} />
        <span>—</span>
        <input aria-label="Сумма до" type="number" min="0" placeholder="До ₽" value={filters.max} onChange={(event) => update('max', event.target.value)} />
      </div>
      {rangeError && <p className={styles.error} role="alert">{rangeError}</p>}
    </section>
  );
}
