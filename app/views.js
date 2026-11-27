// Hearth Budget — the five pages. Each render function takes the store and
// returns an HTML string; main.js injects it and wires up the controls.
// The store holds income, transactions, categories, goals, history and
// transfers, plus the totals the views need.

// ---- Dashboard ---------------------------------------------------------
function renderDashboard(store) {
  const spent = store.totalSpent();
  const income = store.totalIncome();
  const saved = store.totalTransfers();
  const left = income - spent - saved;
  const slices = store.categories
    .map(c => ({ label: c.name, value: store.spentByCategory(c.id), color: c.color }))
    .filter(s => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const recent = [...store.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  const alerts = store.categories
    .map(c => ({ cat: c, spent: store.spentByCategory(c.id) }))
    .filter(x => x.spent >= x.cat.budget * 0.9)
    .sort((a, b) => (b.spent / b.cat.budget) - (a.spent / a.cat.budget));
  const topGoals = [...store.goals].sort((a, b) => (b.saved / b.target) - (a.saved / a.target)).slice(0, 2);
  const overCats = store.categories.filter(c => store.spentByCategory(c.id) > c.budget).map(c => c.name);
  const donutHint = overCats.length
    ? overCats.join(" and ") + (overCats.length > 1 ? " are" : " is") + " over the limit — see <a href=\"#/budgets\">Budgets</a>."
    : "Every category is inside its limit this month — see <a href=\"#/budgets\">Budgets</a>.";

  return '' +
  '<section class="hero"><h1>Good evening, Alder family</h1>' +
  '<p class="lede">Here is where November 2026 stands. Every figure below comes from your own list of transactions — nothing is estimated.</p></section>' +
  '<section class="cards">' +
    '<div class="card stat"><span class="stat-label">Income in November</span><span class="stat-value good">' + money(income) + '</span><span class="stat-sub">4 paydays and deposits</span></div>' +
    '<div class="card stat"><span class="stat-label">Spent so far</span><span class="stat-value">' + money(spent) + '</span><span class="stat-sub">' + store.transactions.length + ' purchases</span></div>' +
    '<div class="card stat"><span class="stat-label">Moved to savings</span><span class="stat-value good">' + money(saved) + '</span><span class="stat-sub">Emergency fund</span></div>' +
    '<div class="card stat"><span class="stat-label">Left to use</span><span class="stat-value good">' + money(left) + '</span><span class="stat-sub">Income minus spending and savings</span></div>' +
  '</section>' +
  '<section class="grid-two">' +
    '<div class="card"><h2>Where the money went</h2>' +
      '<div class="donut-wrap">' + donutChart(slices, 240) + '<ul class="legend">' + donutLegend(slices) + '</ul></div>' +
      '<p class="hint">Housing is the biggest slice, as usual. ' + donutHint + '</p></div>' +
    '<div class="card"><h2>Budget watch</h2>' +
      (alerts.length ? '<ul class="alerts">' + alerts.map(a => {
        const over = a.spent > a.cat.budget;
        return '<li class="' + (over ? 'over' : 'near') + '"><strong>' + a.cat.name + '</strong> — ' + money(a.spent) + ' of ' + money(a.cat.budget) +
          (over ? ' — ' + money(a.spent - a.cat.budget) + ' over the limit' : ' — ' + pct(a.spent, a.cat.budget) + '% of the limit') + '</li>';
      }).join("") + '</ul>' : '<p>Every category is comfortably inside its limit.</p>') +
      '<h2 class="subhead">Savings goals</h2>' +
      topGoals.map(g => '<div class="goal-mini"><div class="goal-mini-top"><strong>' + g.name + '</strong><span>' + money(g.saved) + ' of ' + money(g.target) + '</span></div>' +
        '<div class="bar"><span style="width:' + clamp(pct(g.saved, g.target), 0, 100) + '%"></span></div></div>').join("") +
      '<p class="hint"><a href="#/goals">See all four goals</a></p></div>' +
  '</section>' +
  '<section class="card"><h2>Latest spending</h2>' +
    '<table class="tx"><thead><tr><th>Date</th><th>Where</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    recent.map(t => '<tr><td>' + shortDate(t.date) + '</td><td>' + escapeHtml(t.payee) + '</td><td>' + store.categoryName(t.category) + '</td><td class="num">' + money(t.amount) + '</td></tr>').join("") +
    '</tbody></table><p class="hint"><a href="#/transactions">See all ' + store.transactions.length + ' transactions</a></p></section>';
}

// ---- Transactions ------------------------------------------------------
function transactionRows(store, list) {
  return list.map(t =>
    '<tr><td>' + shortDate(t.date) + '</td><td>' + escapeHtml(t.payee) + '</td>' +
    '<td>' + store.categoryName(t.category) + '</td>' +
    '<td>' + escapeHtml(t.note || "") + '</td>' +
    '<td class="num">' + money(t.amount) + '</td>' +
    '<td class="row-actions"><button type="button" data-action="edit-tx" data-id="' + t.id + '">Edit</button>' +
    '<button type="button" data-action="delete-tx" data-id="' + t.id + '">Delete</button></td></tr>'
  ).join("");
}

function renderTransactions(store, filter) {
  const cats = store.categories;
  const q = (filter.query || "").toLowerCase();
  const list = store.transactions.filter(t =>
    (!filter.category || t.category === filter.category) &&
    (!q || t.payee.toLowerCase().includes(q) || (t.note || "").toLowerCase().includes(q))
  ).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const editing = filter.editing ? store.transactions.find(t => t.id === filter.editing) : null;

  return '' +
  '<section class="hero"><h1>Transactions</h1>' +
  '<p class="lede">Every purchase in November 2026. Add one, fix a mistake, or remove a duplicate — the totals on every page update at once.</p></section>' +
  '<section class="card"><h2>' + (editing ? 'Edit transaction' : 'Add a transaction') + '</h2>' +
  '<form id="tx-form" class="form-grid">' +
    '<label>Date<input type="date" name="date" required value="' + (editing ? editing.date : '2026-11-27') + '"></label>' +
    '<label>Where<input type="text" name="payee" required maxlength="60" placeholder="Shop or payee" value="' + (editing ? escapeHtml(editing.payee) : '') + '"></label>' +
    '<label>Category<select name="category">' + cats.map(c => '<option value="' + c.id + '"' + (editing && editing.category === c.id ? ' selected' : '') + '>' + c.name + '</option>').join("") + '</select></label>' +
    '<label>Amount ($)<input type="number" name="amount" required min="0.01" step="0.01" placeholder="0.00" value="' + (editing ? editing.amount : '') + '"></label>' +
    '<label>Note<input type="text" name="note" maxlength="80" placeholder="Optional note" value="' + (editing ? escapeHtml(editing.note || '') : '') + '"></label>' +
    '<div class="form-actions"><button type="submit" class="primary">' + (editing ? 'Save changes' : 'Add transaction') + '</button>' +
    (editing ? '<button type="button" data-action="cancel-edit">Cancel</button>' : '') + '</div>' +
  '</form></section>' +
  '<section class="card"><h2>All transactions</h2>' +
  '<div class="filters"><label>Category <select id="filter-category"><option value="">All categories</option>' +
    cats.map(c => '<option value="' + c.id + '"' + (filter.category === c.id ? ' selected' : '') + '>' + c.name + '</option>').join("") + '</select></label>' +
  '<label>Search <input type="search" id="filter-query" placeholder="Shop or note" value="' + escapeHtml(filter.query || '') + '"></label>' +
  '<span class="count">Showing ' + list.length + ' of ' + store.transactions.length + '</span></div>' +
  '<div class="table-scroll"><table class="tx"><thead><tr><th>Date</th><th>Where</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>' +
  '<tbody>' + (list.length ? transactionRows(store, list) : '<tr><td colspan="6">Nothing matches — try a different category or search.</td></tr>') + '</tbody></table></div></section>';
}

// ---- Budgets -----------------------------------------------------------
function renderBudgets(store) {
  const totalBudget = store.categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = store.totalSpent();
  const cards = store.categories.map(c => {
    const spent = store.spentByCategory(c.id);
    const p = pct(spent, c.budget);
    const over = spent > c.budget;
    const left = c.budget - spent;
    return '<article class="card budget-card' + (over ? ' over' : '') + '">' +
      '<div class="budget-top"><h3>' + c.name + '</h3><span class="budget-pct">' + p + '%</span></div>' +
      '<div class="bar big"><span style="width:' + clamp(p, 0, 100) + '%;background:' + (over ? '#c0392b' : c.color) + '"></span></div>' +
      '<p><strong>' + money(spent) + '</strong> spent of <strong>' + money(c.budget) + '</strong> limit</p>' +
      '<p class="' + (over ? 'over-text' : 'ok-text') + '">' + (over ? money(-left) + ' over the limit — dinner at home this week would help.' : money(left) + ' left for the rest of November.') + '</p>' +
      '<form class="limit-form" data-category="' + c.id + '"><label>Monthly limit $<input type="number" name="limit" min="0" step="10" value="' + c.budget + '" required></label>' +
      '<button type="submit">Update limit</button></form></article>';
  }).join("");
  return '' +
  '<section class="hero"><h1>Budgets</h1>' +
  '<p class="lede">A limit for each part of the household. November\'s limits add up to ' + money(totalBudget) + '; so far you have spent ' + money(totalSpent) + ' of that.</p></section>' +
  '<section class="grid-cards">' + cards + '</section>' +
  '<section class="card"><h2>How limits work here</h2>' +
  '<p>Set a limit you can honestly keep. When a category passes 90% of its limit it shows up on the <a href="#/">Dashboard</a> as a warning; over the limit it turns red. Limits are yours to change — a limit that no longer fits the month is worse than no limit at all.</p></section>';
}

// ---- Savings goals -----------------------------------------------------
function renderGoals(store) {
  const cards = store.goals.map(g => {
    const p = pct(g.saved, g.target);
    const done = g.saved >= g.target;
    return '<article class="card goal-card' + (done ? ' done' : '') + '">' +
      '<h3>' + g.name + '</h3><p>' + g.note + '</p>' +
      '<div class="bar big"><span style="width:' + clamp(p, 0, 100) + '%"></span></div>' +
      '<p><strong>' + money(g.saved) + '</strong> saved of <strong>' + money(g.target) + '</strong> — ' + p + '%</p>' +
      (done ? '<p class="ok-text">Goal reached — well done.</p>' :
        '<p>' + money(g.target - g.saved) + ' to go.</p>' +
        '<form class="goal-form" data-goal="' + g.id + '"><label>Add $<input type="number" name="amount" min="1" step="1" placeholder="50" required></label><button type="submit">Add to goal</button></form>') +
      '</article>';
  }).join("");
  return '' +
  '<section class="hero"><h1>Savings goals</h1>' +
  '<p class="lede">Four things the family is saving for. Add money whenever there is some to spare — the bars move right away.</p></section>' +
  '<section class="grid-cards">' + cards + '</section>' +
  '<section class="card"><h2>Start a new goal</h2>' +
  '<form id="goal-new" class="form-grid">' +
    '<label>Goal name<input type="text" name="name" required maxlength="50" placeholder="e.g. New bikes"></label>' +
    '<label>Target ($)<input type="number" name="target" required min="1" step="10" placeholder="500"></label>' +
    '<label>Why<input type="text" name="note" maxlength="90" placeholder="What is it for?"></label>' +
    '<div class="form-actions"><button type="submit" class="primary">Add goal</button></div>' +
  '</form></section>';
}

// ---- Monthly history ---------------------------------------------------
function renderHistory(store) {
  const rows = store.history;
  const chart = barsChart(rows.map(r => ({ label: r.month.split(" ")[0], income: r.income, spent: r.spent })), 760, 300);
  const table = rows.map(r => {
    const saved = r.income - r.spent;
    return '<tr><td>' + r.month + '</td><td class="num">' + money(r.income) + '</td><td class="num">' + money(r.spent) + '</td>' +
      '<td class="num good">' + money(saved) + '</td><td class="num">' + pct(saved, r.income) + '%</td></tr>';
  }).join("");
  const avgSaved = rows.reduce((s, r) => s + (r.income - r.spent), 0) / rows.length;
  return '' +
  '<section class="hero"><h1>Monthly history</h1>' +
  '<p class="lede">Eleven months of the Alder household. Income stays steady; spending moves with the seasons. On average the family puts away ' + money(avgSaved) + ' a month.</p></section>' +
  '<section class="card"><h2>Income vs spending</h2>' + chart +
  '<p class="legend-line"><span class="dot" style="background:#2f6f5e"></span> Income &nbsp; <span class="dot" style="background:#d96c4f"></span> Spending</p></section>' +
  '<section class="card"><h2>Month by month</h2>' +
  '<div class="table-scroll"><table class="tx"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th><th class="num">Saved %</th></tr></thead>' +
  '<tbody>' + table + '</tbody></table></div>' +
  '<p class="hint">November\'s row updates itself as you add transactions — it always matches the Dashboard.</p></section>';
}
