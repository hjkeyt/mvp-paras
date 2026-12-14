
const CATEGORIES = ['Продукты', 'Стики', 'Хобби', 'Развлечения', 'Еда', 'Транспорт', 'Жильё', 'Другое'];
const $ = (id) => document.getElementById(id);
let expenses = loadExpenses();

// Локальная дата в формате ГГГГ-ММ-ДД
function today() {
  return new Date().toLocaleDateString('sv-SE');
}

function visibleExpenses() {
  const filter = $('filter').value;
  return filter === 'Все' ? expenses : expenses.filter((e) => e.category === filter);
}

function update() {
  const visible = visibleExpenses();
  renderList($('list'), visible, deleteExpense);
  const month = today().slice(0, 7);
  renderTotal($('total'), visible.filter((e) => e.date.startsWith(month)));
}

function showError(text) {
  $('error').textContent = text;
  $('list-error').textContent = text;
}

function commit(next) {
  try {
    saveExpenses(next);
    expenses = next;
    showError('');
    return true;
  } catch {
    showError('Не удалось сохранить: хранилище браузера недоступно.');
    return false;
  } finally {
    update();
  }
}

function deleteExpense(id) {
  commit(expenses.filter((e) => e.id !== id));
}

$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  $('status').textContent = '';
  const input = {
    title: $('title').value.trim(),
    amount: $('amount').value.trim(),
  };
  const error = validateExpense(input);
  if (error) {
    showError(error);
    return;
  }
  const expense = {
    ...input,
    date: today(),
    id: String(Date.now()),
    amount: parseAmount(input.amount),
    category: $('category').value,
  };
  if (commit([expense, ...expenses])) {
    $('status').textContent = 'Расход добавлен.';
    $('title').value = '';
    $('amount').value = '';
  }
});

$('filter').addEventListener('change', update);
$('export').addEventListener('click', () => downloadCsv(visibleExpenses()));

CATEGORIES.forEach((name) => $('category').add(new Option(name)));
['Все', ...CATEGORIES].forEach((name) => $('filter').add(new Option(name)));
document.querySelectorAll('nav button').forEach((button) => {
  button.addEventListener('click', () => {
    showError('');
    $('status').textContent = '';
    document.querySelectorAll('nav button').forEach((other) => {
      const active = other === button;
      other.setAttribute('aria-pressed', active);
      $(`view-${other.dataset.view}`).hidden = !active;
    });
    update();
  });
});
update();
