import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const FinanceContext = createContext(null);
const STORAGE_KEY = 'finance-tracker-transactions';

const initialTransactions = [
  { id: 't-1001', title: 'Зарплата', type: 'income', category: 'Зарплата', amount: 85000, date: '2026-12-01', status: 'completed', note: 'Основная работа' },
  { id: 't-1002', title: 'Продукты на неделю', type: 'expense', category: 'Продукты', amount: 4200, date: '2026-12-03', status: 'completed', note: 'Покупки в супермаркете' },
  { id: 't-1003', title: 'Подписка на сервис', type: 'expense', category: 'Подписки', amount: 599, date: '2026-12-05', status: 'completed', note: 'Ежемесячная подписка' },
  { id: 't-1004', title: 'Фриланс-проект', type: 'income', category: 'Подработка', amount: 12500, date: '2026-12-08', status: 'completed', note: 'Вёрстка небольшого сайта' },
  { id: 't-1005', title: 'Проездной', type: 'expense', category: 'Транспорт', amount: 1800, date: '2026-12-10', status: 'completed', note: '' },
  { id: 't-1006', title: 'Новый SSD', type: 'expense', category: 'Техника', amount: 6900, date: '2026-12-18', status: 'planned', note: 'Покупка запланирована' },
  { id: 't-1007', title: 'Стипендия', type: 'income', category: 'Стипендия', amount: 3500, date: '2026-12-20', status: 'planned', note: 'Ожидаемое поступление' },
  { id: 't-1008', title: 'Кофе', type: 'expense', category: 'Кафе', amount: 450, date: '2026-12-22', status: 'completed', note: 'Кофейня рядом с университетом' },
];

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialTransactions;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialTransactions;
  } catch {
    return initialTransactions;
  }
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => loadTransactions());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Хранилище может быть недоступно в приватном режиме браузера.
    }
  }, [transactions]);

  const addTransaction = useCallback((data) => {
    const transaction = { ...data, id: crypto.randomUUID() };
    setTransactions((current) => [transaction, ...current]);
    return transaction.id;
  }, []);

  const updateTransaction = useCallback((id, data) => {
    setTransactions((current) => current.map((item) => (
      item.id === id ? { ...item, ...data, id } : item
    )));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(() => ({
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  }), [transactions, addTransaction, updateTransaction, deleteTransaction]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance должен использоваться внутри FinanceProvider');
  return context;
}
