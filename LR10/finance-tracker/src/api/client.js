const delay = (milliseconds, signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, milliseconds);
  if (signal) {
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Запрос отменён', 'AbortError'));
    }, { once: true });
  }
});

const seedTransactions = [
  { id: 't-1001', title: 'Зарплата', type: 'income', category: 'Зарплата', amount: 85000, date: '2026-12-01', status: 'completed', note: 'Основная работа' },
  { id: 't-1002', title: 'Продукты на неделю', type: 'expense', category: 'Продукты', amount: 4200, date: '2026-12-03', status: 'completed', note: 'Покупки в супермаркете' },
  { id: 't-1003', title: 'Подписка на сервис', type: 'expense', category: 'Подписки', amount: 599, date: '2026-12-05', status: 'completed', note: 'Ежемесячная подписка' },
  { id: 't-1004', title: 'Фриланс-проект', type: 'income', category: 'Подработка', amount: 12500, date: '2026-12-08', status: 'completed', note: 'Вёрстка небольшого сайта' },
  { id: 't-1005', title: 'Проездной', type: 'expense', category: 'Транспорт', amount: 1800, date: '2026-12-10', status: 'completed', note: '' },
  { id: 't-1006', title: 'Новый SSD', type: 'expense', category: 'Техника', amount: 6900, date: '2026-12-18', status: 'planned', note: 'Покупка запланирована' },
  { id: 't-1007', title: 'Стипендия', type: 'income', category: 'Стипендия', amount: 3500, date: '2026-12-20', status: 'planned', note: 'Ожидаемое поступление' },
  { id: 't-1008', title: 'Кофе', type: 'expense', category: 'Кафе', amount: 450, date: '2026-12-22', status: 'completed', note: 'Кофейня рядом с университетом' },
];

export const categories = {
  income: ['Зарплата', 'Подработка', 'Стипендия', 'Подарки', 'Инвестиции', 'Другое'],
  expense: ['Продукты', 'Транспорт', 'Жильё', 'Кафе', 'Подписки', 'Техника', 'Здоровье', 'Развлечения', 'Другое'],
};

export async function fetchTransactions({ signal } = {}) {
  await delay(450, signal);
  return seedTransactions.map((transaction) => ({ ...transaction }));
}

export async function searchTransactions({ query, signal, transactions = seedTransactions } = {}) {
  await delay(250, signal);
  if (signal?.aborted) throw new DOMException('Запрос отменён', 'AbortError');
  const items = transactions;
  const normalized = query.trim().toLocaleLowerCase('ru-RU');
  if (!normalized) return items;
  return items.filter((item) =>
    `${item.title} ${item.note}`.toLocaleLowerCase('ru-RU').includes(normalized),
  );
}

export async function fetchTransactionById(id, { signal, transactions = seedTransactions } = {}) {
  await delay(250, signal);
  if (signal?.aborted) throw new DOMException('Запрос отменён', 'AbortError');
  const items = transactions;
  return items.find((item) => item.id === id) ?? null;
}
