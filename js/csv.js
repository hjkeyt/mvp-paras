// Кавычки экранируются; апостроф не даёт Excel выполнить текст как формулу
function escapeCell(value) {
  const text = String(value).replace(/^[=+\-@]/, "'$&");
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadCsv(expenses) {
  const rows = [['Дата', 'Название', 'Категория', 'Сумма']];
  expenses.forEach((e) => rows.push([e.date, e.title, e.category, e.amount]));
  const csv = rows.map((row) => row.map(escapeCell).join(';')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'expenses.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}
