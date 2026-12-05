import { Link } from 'react-router-dom';

const PLACEHOLDER = '/no-poster.svg';

function MovieCard({ movie }) {
  // Защита от пустых данных
  if (!movie) return null;

  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : PLACEHOLDER;

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} state={{ movie }}>
        <img
          className="movie-card__poster"
          src={posterUrl}
          alt={movie.Title}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
        />
        <div className="movie-card__body">
          <h3 className="movie-card__title">{movie.Title}</h3>
          <p className="movie-card__year">{movie.Year}</p>
        </div>
      </Link>
    </article>
  );
}

// ВОТ ЭТА СТРОКА ОБЯЗАТЕЛЬНА:
export default MovieCard;