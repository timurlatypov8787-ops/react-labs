import { useEffect, useMemo, useState } from 'react';
import { categories } from '../../api/client.js';
import { validateTransaction } from '../../utils/validators.js';
import styles from './TransactionForm.module.css';

const today = new Date().toISOString().slice(0, 10);
const emptyValues = {
  title: '', type: 'expense', category: '', amount: '', date: today, status: 'completed', note: '',
};

export default function TransactionForm({ initialValues, onSubmit, submitLabel = 'Сохранить операцию' }) {
  const [values, setValues] = useState(() => ({ ...emptyValues, ...initialValues }));
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setValues({ ...emptyValues, ...initialValues });
    setTouched({});
    setSubmitted(false);
  }, [initialValues]);

  const errors = useMemo(() => validateTransaction(values), [values]);
  const showError = (field) => (touched[field] || submitted) && errors[field];
  const update = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === 'type') setValues((current) => ({ ...current, type: value, category: '' }));
  };
  const blur = (field) => setTouched((current) => ({ ...current, [field]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    onSubmit({ ...values, amount: Number(values.amount) });
  };

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="title">Название операции</label>
        <input id="title" value={values.title} maxLength={70} onChange={(event) => update('title', event.target.value)} onBlur={() => blur('title')} aria-invalid={Boolean(showError('title'))} aria-describedby={showError('title') ? 'title-error' : 'title-help'} />
        <small id="title-help">{values.title.length}/70 символов</small>
        {showError('title') && <span id="title-error" className={styles.error} role="alert">{errors.title}</span>}
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="type">Тип операции</label>
          <select id="type" value={values.type} onChange={(event) => update('type', event.target.value)} onBlur={() => blur('type')}>
            <option value="expense">Расход</option><option value="income">Доход</option>
          </select>
          {showError('type') && <span className={styles.error} role="alert">{errors.type}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="category">Категория</label>
          <select id="category" value={values.category} onChange={(event) => update('category', event.target.value)} onBlur={() => blur('category')} aria-invalid={Boolean(showError('category'))} aria-describedby={showError('category') ? 'category-error' : undefined}>
            <option value="">Выберите категорию</option>
            {categories[values.type].map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
          {showError('category') && <span id="category-error" className={styles.error} role="alert">{errors.category}</span>}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="amount">Сумма, ₽</label>
          <input id="amount" type="number" min="0.01" step="0.01" value={values.amount} onChange={(event) => update('amount', event.target.value)} onBlur={() => blur('amount')} aria-invalid={Boolean(showError('amount'))} aria-describedby={showError('amount') ? 'amount-error' : undefined} />
          {showError('amount') && <span id="amount-error" className={styles.error} role="alert">{errors.amount}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="date">Дата</label>
          <input id="date" type="date" value={values.date} onChange={(event) => update('date', event.target.value)} onBlur={() => blur('date')} aria-invalid={Boolean(showError('date'))} aria-describedby={showError('date') ? 'date-error' : undefined} />
          {showError('date') && <span id="date-error" className={styles.error} role="alert">{errors.date}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="status">Статус</label>
        <select id="status" value={values.status} onChange={(event) => update('status', event.target.value)} onBlur={() => blur('status')}>
          <option value="completed">Проведена</option><option value="planned">Запланирована</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="note">Комментарий / заметка</label>
        <textarea id="note" rows="4" value={values.note} onChange={(event) => update('note', event.target.value)} />
        <small className={values.note.length > 180 ? styles.warning : ''}>{values.note.length}/180 символов</small>
      </div>

      <button className={styles.submit} type="submit">{submitLabel}</button>
    </form>
  );
}
