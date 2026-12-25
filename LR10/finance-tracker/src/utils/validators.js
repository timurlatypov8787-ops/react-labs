export function validateTransaction(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Введите название операции';
  if (values.title.trim().length > 70) errors.title = 'Название должно содержать не более 70 символов';
  if (!Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) {
    errors.amount = 'Сумма должна быть больше нуля';
  }
  if (!values.date || Number.isNaN(Date.parse(values.date))) errors.date = 'Укажите корректную дату';
  if (!values.category) errors.category = 'Выберите категорию';
  if (!['income', 'expense'].includes(values.type)) errors.type = 'Выберите тип операции';
  if (!['completed', 'planned'].includes(values.status)) errors.status = 'Выберите статус операции';
  return errors;
}

export function validateAmountRange(min, max) {
  const minValue = min === '' ? null : Number(min);
  const maxValue = max === '' ? null : Number(max);
  if ((minValue !== null && (!Number.isFinite(minValue) || minValue < 0))
    || (maxValue !== null && (!Number.isFinite(maxValue) || maxValue < 0))) {
    return 'Суммы должны быть неотрицательными числами';
  }
  if (minValue !== null && maxValue !== null && minValue > maxValue) {
    return 'Минимальная сумма не может превышать максимальную';
  }
  return '';
}
