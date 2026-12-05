import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'ВАШ_КЛЮЧ';
const DEBOUNCE_MS = 500;

function SearchPage() {
  // Доп. задание 1: Синхронизация с URL через useSearchParams
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState(initialQuery ? 'loading' : 'idle');
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async (q) => {
    if (!q.trim()) return;
    setStatus('loading');
    setError(null);
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(q)}&apikey=${API_KEY}`);
      const data = await res.json();
      
      if (data.Response === 'False') {
        setMovies([]);
        setStatus('error');
        setError('Ничего не найдено');
        return;
      }
      setMovies(data.Search);
      setStatus('success');
    } catch (err) {
      setMovies([]);
      setStatus('error');
      setError('Ошибка сети');
    }
  }, []);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length >= 3) {
        fetchMovies(query);
        // Обновляем URL без перезагрузки страницы (replace: true убирает мусор из истории)
        setSearchParams({ q: query }, { replace: true });
      } else if (query.length === 0) {
        setMovies([]);
        setStatus('idle');
        setSearchParams({}, { replace: true });
      }
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query, fetchMovies, setSearchParams]);

  // При первом монтировании, если в URL есть ?q=, делаем запрос
  useEffect(() => {
    if (initialQuery) fetchMovies(initialQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'loading' || !query.trim()) return;
    fetchMovies(query);
    setSearchParams({ q: query });
  };

  return (
    <div>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-form__input"
          type="text"
          placeholder="Введите название фильма..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="search-form__button" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Поиск...' : 'Найти'}
        </button>
      </form>

      {status === 'idle' && <p className="hint">Введите название фильма...</p>}
      {status === 'loading' && <div className="loading"><span className="spinner"></span> Загрузка...</div>}
      {status === 'error' && <div className="error">Ошибка: {error}</div>}
      {status === 'success' && movies.length === 0 && <p className="hint">Ничего не найдено.</p>}
      
      {status === 'success' && movies.length > 0 && (
        <div className="movie-list">
          {movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
        </div>
      )}
    </div>
  );
}

export default SearchPage;