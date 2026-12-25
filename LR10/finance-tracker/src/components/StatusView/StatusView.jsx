import styles from './StatusView.module.css';

export function LoadingView() {
  return <div className={styles.state} role="status">Загружаем операции…</div>;
}

export function ErrorView({ message, onRetry }) {
  return (
    <div className={styles.state} role="alert">
      <strong>Не удалось загрузить данные</strong>
      <span>{message}</span>
      <button type="button" onClick={onRetry}>Повторить</button>
    </div>
  );
}

export function EmptyView({ children = 'Операции не найдены' }) {
  return <div className={styles.state}><strong>{children}</strong><span>Попробуйте изменить фильтры или добавить новую операцию.</span></div>;
}
