function SearchHistory({ items, onSelect, onClear }) {
  if (items.length === 0) return null;

  return (
    <div className="search-history" aria-label="История поиска">
      <span className="search-history-label">История:</span>

      {items.map((query) => (
        <button
          key={query}
          type="button"
          className="search-history-tag"
          onClick={() => onSelect(query)}
        >
          {query}
        </button>
      ))}

      <button
        type="button"
        className="search-history-clear"
        onClick={onClear}
      >
        Очистить историю
      </button>
    </div>
  );
}

export default SearchHistory;