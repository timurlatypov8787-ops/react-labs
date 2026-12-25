import { useEffect, useMemo, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoSearch from './components/TodoSearch';
import SearchHistory from './components/SearchHistory';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import { useDebounce } from './hooks/useDebounce';
import { searchTodos } from './api/todosApi';
import './App.css';

const STORAGE_KEY = 'todos';
const SEARCH_HISTORY_KEY = 'searchHistory';
const MAX_HISTORY = 5;

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSearchHistory() {
  try {
    const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === 'string' && item.trim())
      : [];
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [committedQuery, setCommittedQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchHistory, setSearchHistory] = useState(loadSearchHistory);

  const trimmedQuery = searchQuery.trim();
  const debouncedTyped = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    setCommittedQuery(debouncedTyped);
  }, [debouncedTyped]);

  const debouncedQuery = committedQuery;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
        setSearchHistory((prev) =>
          [debouncedQuery, ...prev.filter((q) => q !== debouncedQuery)].slice(
            0,
            MAX_HISTORY
          )
        );
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск задач');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery);

  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map((todo) => [todo.id, todo]));
    return searchResults.map((item) => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  const visibleTodos = useMemo(() => {
    return visibleBaseTodos.filter((todo) => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [visibleBaseTodos, filter]);

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    }),
    [todos]
  );

  const foundCount =
    isSearchActive && searchResults !== null ? visibleBaseTodos.length : null;

  const handleAdd = (text) => {
    const newTodo = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id, text) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
  };

  const handleSelectHistory = (query) => {
    setSearchQuery(query);
    setCommittedQuery(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCommittedQuery('');
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <main className="app">
      <h1>Задачи</h1>

      <TodoForm onAdd={handleAdd} />

      <TodoSearch
        value={searchQuery}
        onChange={handleSearchChange}
        onClear={handleClearSearch}
        isSearching={isSearching}
      />

      <SearchHistory
        items={searchHistory}
        onSelect={handleSelectHistory}
        onClear={handleClearHistory}
      />

      <TodoFilters
        filter={filter}
        onFilterChange={setFilter}
        counts={counts}
        foundCount={foundCount}
        totalCount={todos.length}
      />

      <TodoList
        todos={visibleTodos}
        totalCount={todos.length}
        filter={filter}
        isSearchActive={isSearchActive}
        searchError={searchError}
        searchQuery={debouncedQuery}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </main>
  );
}

export default App;