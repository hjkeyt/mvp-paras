// Возвращает текст ошибки или пустую строку
function validateExpense({ title, amount }) {
  if (!title) return 'Введите название.';
  if (!/^\d+([.,]\d{1,2})?$/.test(amount)) return 'Сумма: число, не более 2 знаков после запятой.';
  if (parseAmount(amount) <= 0) return 'Сумма должна быть больше нуля.';
  return '';
}

function parseAmount(value) {
  return Number(value.replace(',', '.'));
}
