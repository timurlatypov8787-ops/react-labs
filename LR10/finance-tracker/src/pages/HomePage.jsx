import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTransactions, searchTransactions } from '../api/client.js';
import FilterBar from '../components/FilterBar/FilterBar.jsx';
import TransactionList from '../components/TransactionList/TransactionList.jsx';
import { ErrorView, LoadingView } from '../components/StatusView/StatusView.jsx';
import { useFinance } from '../context/FinanceContext.jsx';
import useDebounce from '../hooks/useDebounce.js';
import { calculateTotals } from '../utils/calculations.js';
import { validateAmountRange } from '../utils/validators.js';
import { formatMoney } from '../utils/formatters.js';
import styles from './HomePage.module.css';

const defaultFilters = { query: '', type: 'all', category: 'all', status: 'all', min: '', max: '' };

function SummaryCard({ label, value, tone, caption }) {
  return (
    <article className={`${styles.summaryCard} ${tone ? styles[tone] : ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{caption}</small>
    </article>
  );
}

export default function HomePage() {
  const { transactions } = useFinance();
  const [apiStatus, setApiStatus] = useState('idle');
  const [apiError, setApiError] = useState('');
  const [apiReady, setApiReady] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [searchedIds, setSearchedIds] = useState(null);
  const [filters, setFilters] = useState(defaultFilters);
  const debouncedQuery = useDebounce(filters.query, 300);

  const load = useCallback(async (signal) => {
    setApiStatus('loading');
    setApiError('');
    try {
      await fetchTransactions({ signal });
      if (!signal.aborted) {
        setApiReady(true);
        setApiStatus('success');
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        setApiError(error.message);
        setApiStatus('error');
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load, retryCount]);

  useEffect(() => {
    const controller = new AbortController();
    searchTransactions({ query: debouncedQuery, signal: controller.signal, transactions })
      .then((items) => {
        if (!controller.signal.aborted) setSearchedIds(new Set(items.map((item) => item.id)));
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setApiError(error.message);
      });
    return () => controller.abort();
  }, [debouncedQuery, transactions]);

  const rangeError = validateAmountRange(filters.min, filters.max);
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);

  const filteredTransactions = useMemo(() => {
    if (rangeError) return [];
    const query = debouncedQuery.trim().toLocaleLowerCase('ru-RU');
    return transactions.filter((item) => {
      const matchesQuery = searchedIds ? searchedIds.has(item.id) : `${item.title} ${item.note}`.toLocaleLowerCase('ru-RU').includes(query);
      const matchesType = filters.type === 'all' || item.type === filters.type;
      const matchesCategory = filters.category === 'all' || item.category === filters.category;
      const matchesStatus = filters.status === 'all' || item.status === filters.status;
      const amount = Number(item.amount);
      const matchesMin = filters.min === '' || amount >= Number(filters.min);
      const matchesMax = filters.max === '' || amount <= Number(filters.max);
      return matchesQuery && matchesType && matchesCategory && matchesStatus && matchesMin && matchesMax;
    });
  }, [transactions, debouncedQuery, filters, rangeError, searchedIds]);

  const availableCategories = useMemo(() => (
    [...new Set(transactions.map((item) => item.category))].sort((a, b) => a.localeCompare(b, 'ru'))
  ), [transactions]);

  if (!apiReady && apiStatus === 'loading') return <LoadingView />;
  if (apiStatus === 'error') return <ErrorView message={apiError} onRetry={() => setRetryCount((count) => count + 1)} />;

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>ВАШИ ФИНАНСЫ</p>
          <h1>Добро пожаловать!</h1>
          <p className={styles.subtitle}>Контролируйте деньги и планируйте расходы.</p>
        </div>
        <Link className={styles.primaryButton} to="/add">＋ Новая операция</Link>
      </div>

      <section className={styles.summary} aria-label="Сводка финансов">
        <SummaryCard label="Текущий баланс" value={formatMoney(totals.balance)} caption="По проведённым операциям" />
        <SummaryCard label="Доходы" value={formatMoney(totals.income)} tone="incomeCard" caption="Все поступления" />
        <SummaryCard label="Расходы" value={formatMoney(totals.expense)} tone="expenseCard" caption="Все списания" />
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeading}>
          <div><h2>История операций</h2><p>Поиск и фильтрация ваших транзакций</p></div>
          <span className={styles.count}>{filteredTransactions.length} операций</span>
        </div>
        <FilterBar filters={filters} onChange={setFilters} categories={availableCategories} rangeError={rangeError} />
        <TransactionList transactions={filteredTransactions} />
      </section>
    </div>
  );
}
