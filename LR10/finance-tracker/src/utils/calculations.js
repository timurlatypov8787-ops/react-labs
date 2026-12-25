export function calculateTotals(transactions) {
  const completed = transactions.filter((item) => item.status === 'completed');
  const income = completed.filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const expense = completed.filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0);
  return { income, expense, balance: income - expense };
}

export function getCategorySummary(transactions, type) {
  const selected = transactions.filter((item) => item.type === type && item.status === 'completed');
  const totals = selected.reduce((result, item) => {
    result[item.category] = (result[item.category] ?? 0) + Number(item.amount);
    return result;
  }, {});
  const grandTotal = Object.values(totals).reduce((sum, amount) => sum + amount, 0);

  return Object.entries(totals)
    .map(([category, total]) => ({
      category,
      total,
      percent: grandTotal > 0 ? (total / grandTotal) * 100 : 0,
      count: selected.filter((item) => item.category === category).length,
    }))
    .sort((a, b) => b.total - a.total);
}
