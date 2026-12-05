import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'ВАШ_КЛЮЧ';
const PLACEHOLDER = '/no-poster.svg';

function MovieDetailsPage() {
  const { id } = useParams(); // Читаем ID из URL
  const navigate = useNavigate(); // Для кнопки "Назад"
  const location = useLocation(); // Для получения переданного state

  // Мгновенно берем данные из state, чтобы не было пустого экрана
  const previewMovie = location.state?.movie || null;
  
  const [movie, setMovie] = useState(previewMovie);
  const [status, setStatus] = useState(previewMovie ? 'preview' : 'loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDetails() {
      setStatus('loading');
      try {
        // Запрос полных данных по ID (?i=id&plot=full)
        const res = await fetch(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=${API_KEY}`, { signal: controller.signal });
        const data = await res.json();
        
        if (data.Response === 'False') throw new Error(data.Error);
        
        setMovie(data);
        setStatus('success');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setStatus('error');
      }
    }

    fetchDetails();
    return () => controller.abort();
  }, [id]);

  const posterUrl = movie?.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>
      
      {/* Если ID неверный или сеть упала, а данных из state нет */}
      {status === 'error' && <div className="error">Ошибка: {error}</div>}
      
      {movie && status !== 'error' && (
        <div className="details-content">
          <img 
            src={posterUrl} 
            alt={movie.Title} 
            className="details-poster" 
            onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
          />
          <div className="details-info">
            <h1>{movie.Title} ({movie.Year})</h1>
            <p><strong>Жанр:</strong> {movie.Genre || 'N/A'}</p>
            <p><strong>Режиссер:</strong> {movie.Director || 'N/A'}</p>
            <p><strong>В ролях:</strong> {movie.Actors || 'N/A'}</p>
            <p><strong>Рейтинг IMDb:</strong> {movie.imdbRating || 'N/A'}</p>
            
            {/* Индикатор догрузки полного описания */}
            {status === 'loading' && <p className="hint">Загрузка полного описания...</p>}
            
            <p className="plot"><strong>Описание:</strong> {movie.Plot || 'Описание отсутствует'}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetailsPage;