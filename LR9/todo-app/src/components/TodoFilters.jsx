function TodoFilters({
  filter,
  onFilterChange,
  counts,
  foundCount,
  totalCount,
}) {
  return (
    <div className="todo-filters" role="group" aria-label="Фильтр задач">
      <button
        type="button"
        className={filter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        Все ({counts.all})
      </button>

      <button
        type="button"
        className={filter === 'active' ? 'active' : ''}
        onClick={() => onFilterChange('active')}
      >
        Активные ({counts.active})
      </button>

      <button
        type="button"
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Выполненные ({counts.completed})
      </button>

      {foundCount !== null && (
        <span className="search-found-counter" aria-live="polite">
          Найдено: {foundCount} из {totalCount}
        </span>
      )}
    </div>
  );
}

export default TodoFilters;