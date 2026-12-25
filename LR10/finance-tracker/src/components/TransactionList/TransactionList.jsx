import { Link } from 'react-router-dom';
import { formatDate, formatMoney } from '../../utils/formatters.js';
import styles from './TransactionList.module.css';

function getIcon(category) {
  const icons = {
    Зарплата: '₽', Подработка: '↗', Стипендия: '🎓', Продукты: '🛒',
    Транспорт: '🚇', Подписки: '▣', Техника: '⌘', Кафе: '☕',
    Жильё: '⌂', Здоровье: '+', Развлечения: '♫', Другое: '•',
  };
  return icons[category] ?? '•';
}

export default function TransactionList({ transactions }) {
  if (!transactions.length) {
    return <div className={styles.empty}>Пока нет операций, соответствующих выбранным условиям.</div>;
  }

  return (
    <div className={styles.list}>
      {transactions.map((item) => (
        <Link to={`/transaction/${item.id}`} key={item.id} className={styles.item}>
          <span className={styles.icon} aria-hidden="true">{getIcon(item.category)}</span>
          <span className={styles.description}>
            <strong>{item.title}</strong>
            <small>{item.category} · {formatDate(item.date)}</small>
          </span>
          <span className={`${styles.amount} ${item.type === 'income' ? styles.income : styles.expense}`}>
            {item.type === 'income' ? '+' : '−'}{formatMoney(item.amount)}
            <small>{item.status === 'planned' ? 'Запланирована' : 'Проведена'}</small>
          </span>
          <span className={styles.arrow} aria-hidden="true">›</span>
        </Link>
      ))}
    </div>
  );
}
