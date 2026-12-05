import { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'ВАШ_КЛЮЧ';

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPopular() {
      try {
        const res = await fetch(`https://www.omdbapi.com/?s=Marvel&apikey=${API_KEY}`);
        const data = await res.json();
        
        if (data.Response === 'False') throw new Error(data.Error);
        
        setMovies(data.Search);
        setStatus('success');
      } catch (err) {
        setError(err.message);
        setStatus('error');
      }
    }
    fetchPopular();
  }, []);

  return (
    <div>
      <h2>Популярные фильмы (Marvel)</h2>
      {status === 'loading' && <div className="loading"><span className="spinner"></span> Загрузка...</div>}
      {status === 'error' && <div className="error">Ошибка: {error}</div>}
      
      {status === 'success' && (
        <div className="movie-list">
          {movies.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
        </div>
      )}
    </div>
  );
}

export default HomePage;