import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext.jsx';
import { getCategorySummary, calculateTotals } from '../utils/calculations.js';
import { formatMoney } from '../utils/formatters.js';
import styles from './AnalyticsPage.module.css';

function CategoryList({ title, items, tone }) {
  return (
    <section className={styles.panel}>
      <h2>{title}</h2>
      {items.length === 0
        ? <p className={styles.empty}>Пока нет проведённых операций в этой группе.</p>
        : <div className={styles.categories}>
          {items.map((item) => (
            <article className={styles.category} key={item.category}>
              <div className={styles.categoryTop}>
                <strong>{item.category}</strong>
                <span>{formatMoney(item.total)} <small>{item.percent.toLocaleString('ru-RU', { maximumFractionDigits: 1 })}%</small></span>
              </div>
              <div className={styles.track}>
                <span className={tone === 'income' ? styles.incomeBar : styles.expenseBar} style={{ width: `${item.percent}%` }} />
              </div>
              <small className={styles.count}>{item.count} {item.count === 1 ? 'операция' : 'операций'}</small>
            </article>
          ))}
        </div>}
    </section>
  );
}

export default function AnalyticsPage() {
  const { transactions } = useFinance();
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const incomeSummary = useMemo(() => getCategorySummary(transactions, 'income'), [transactions]);
  const expenseSummary = useMemo(() => getCategorySummary(transactions, 'expense'), [transactions]);

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>АНАЛИЗ ДАННЫХ</p><h1>Финансовая аналитика</h1><p>Структура проведённых доходов и расходов по категориям.</p></div>
        <Link to="/" className={styles.back}>← К операциям</Link>
      </div>
      <section className={styles.totals}>
        <article><span>Баланс</span><strong>{formatMoney(totals.balance)}</strong></article>
        <article><span>Доходы</span><strong className={styles.incomeText}>{formatMoney(totals.income)}</strong></article>
        <article><span>Расходы</span><strong className={styles.expenseText}>{formatMoney(totals.expense)}</strong></article>
      </section>
      <div className={styles.columns}>
        <CategoryList title="Доходы по категориям" items={incomeSummary} tone="income" />
        <CategoryList title="Расходы по категориям" items={expenseSummary} tone="expense" />
      </div>
      <p className={styles.hint}>В аналитике учитываются только операции со статусом «Проведена». Запланированные операции не изменяют текущий баланс.</p>
    </div>
  );
}
