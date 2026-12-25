import { useMemo } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import TransactionForm from '../components/TransactionForm/TransactionForm.jsx';
import { useFinance } from '../context/FinanceContext.jsx';
import styles from './FormPages.module.css';

export default function ActionPage() {
  const { transactions, addTransaction, updateTransaction } = useFinance();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const initialValues = useMemo(
    () => transactions.find((item) => item.id === editId) ?? null,
    [transactions, editId],
  );

  const handleSubmit = (values) => {
    if (editId && initialValues) {
      updateTransaction(editId, values);
      navigate(`/transaction/${editId}`, { state: { from: location.state?.from ?? '/' } });
    } else {
      const id = addTransaction(values);
      navigate(`/transaction/${id}`, { state: { from: '/' } });
    }
  };

  return (
    <div className={styles.page}>
      <Link to={editId ? `/transaction/${editId}` : '/'} className={styles.back}>← Назад</Link>
      <section className={styles.card}>
        <p className={styles.eyebrow}>УПРАВЛЕНИЕ ФИНАНСАМИ</p>
        <h1>{editId ? 'Редактирование операции' : 'Новая операция'}</h1>
        <p className={styles.description}>{editId ? 'Измените данные и сохраните обновления.' : 'Заполните информацию о доходе или расходе.'}</p>
        {editId && !initialValues
          ? <p className={styles.notFound}>Операция не найдена. Возможно, она была удалена.</p>
          : <TransactionForm key={editId ?? 'new'} initialValues={initialValues ?? undefined} onSubmit={handleSubmit} submitLabel={editId ? 'Сохранить изменения' : 'Добавить операцию'} />}
      </section>
    </div>
  );
}
