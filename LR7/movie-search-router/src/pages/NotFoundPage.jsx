import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="not-found" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>404</h1>
      <p>Такой страницы не существует</p>
      <Link to="/" style={{ color: 'blue', textDecoration: 'underline' }}>
        Вернуться на главную
      </Link>
    </div>
  );
}

export default NotFoundPage;