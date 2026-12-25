import { useRef } from 'react';

function TodoSearch({ value, onChange, onClear, isSearching }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onClear();
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClear();
    }
  };

  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          ref={inputRef}
          type="search"
          className="todo-search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Поиск по задачам"
          placeholder="Поиск задач"
        />

        {isSearching && (
          <span className="search-status" aria-live="polite">
            Поиск...
          </span>
        )}
      </div>

      {value !== '' && (
        <button type="button" onClick={handleClear}>
          Очистить
        </button>
      )}
    </div>
  );
}

export default TodoSearch;