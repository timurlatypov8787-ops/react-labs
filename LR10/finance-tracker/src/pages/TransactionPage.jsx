import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchTransactionById } from '../api/client.js';
import { useFinance } from '../context/FinanceContext.jsx';
import { ErrorView, LoadingView } from '../components/StatusView/StatusView.jsx';
import { formatDate, formatMoney } from '../utils/formatters.js';
import styles from './TransactionPage.module.css';

export default function TransactionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { transactions, deleteTransaction } = useFinance();
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    fetchTransactionById(id, { signal: controller.signal, transactions })
      .then((result) => {
        if (!controller.signal.aborted) setStatus(result ? 'success' : 'notFound');
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message);
          setStatus('error');
        }
      });
    return () => controller.abort();
  }, [id, retryCount, transactions]);

  const transaction = transactions.find((item) => item.id === id);
  const backPath = location.state?.from ?? '/';

  if (status === 'loading') return <LoadingView />;
  if (status === 'error') return <ErrorView message={error} onRetry={() => setRetryCount((count) => count + 1)} />;
  if (status === 'notFound' || !transaction) {
    return <section className={styles.notFound}><h1>Операция не найдена</h1><Link to="/">Вернуться на главную</Link></section>;
  }

  const handleDelete = () => {
    if (window.confirm('Удалить эту операцию? Действие нельзя отменить.')) {
      deleteTransaction(id);
      navigate(backPath, { replace: true });
    }
  };

  return (
    <div className={styles.page}>
      <button className={styles.back} type="button" onClick={() => navigate(backPath)}>← Назад</button>
      <article className={styles.card}>
        <div className={styles.top}>
          <span className={`${styles.type} ${transaction.type === 'income' ? styles.income : styles.expense}`}>
            {transaction.type === 'income' ? 'Доход' : 'Расход'}
          </span>
          <span className={styles.status}>{transaction.status === 'completed' ? 'Проведена' : 'Запланирована'}</span>
        </div>
        <p className={styles.category}>{transaction.category}</p>
        <h1>{transaction.title}</h1>
        <strong className={`${styles.amount} ${transaction.type === 'income' ? styles.income : styles.expense}`}>
          {transaction.type === 'income' ? '+' : '−'}{formatMoney(transaction.amount)}
        </strong>
        <div className={styles.details}>
          <div><span>Дата операции</span><strong>{formatDate(transaction.date)}</strong></div>
          <div><span>Категория</span><strong>{transaction.category}</strong></div>
          <div><span>Статус</span><strong>{transaction.status === 'completed' ? 'Проведена' : 'Запланирована'}</strong></div>
        </div>
        <div className={styles.note}><span>Комментарий</span><p>{transaction.note || 'Комментарий не добавлен.'}</p></div>
        <div className={styles.actions}>
          <Link to={`/add?edit=${transaction.id}`} state={{ from: location.pathname }} className={styles.edit}>Редактировать</Link>
          <button type="button" className={styles.delete} onClick={handleDelete}>Удалить</button>
        </div>
      </article>
    </div>
  );
}
