const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });

function renderList(list, expenses, onDelete) {
  const items = expenses.map((expense) => {
    const item = document.createElement('li');
    const info = document.createElement('span');
    const meta = document.createElement('small');
    const amount = document.createElement('strong');
    const button = document.createElement('button');
    info.textContent = expense.title;
    meta.textContent = `${expense.category}, ${expense.date}`;
    info.append(meta);
    amount.textContent = money.format(expense.amount);
    button.textContent = 'Удалить';
    button.addEventListener('click', () => onDelete(expense.id));
    item.append(info, amount, button);
    return item;
  });
  list.replaceChildren(...items);
  if (!items.length) list.textContent = 'Расходов пока нет. Добавьте первый.';
}

function renderTotal(element, expenses) {
  const sum = expenses.reduce((acc, e) => acc + e.amount, 0);
  element.textContent = money.format(sum);
}
