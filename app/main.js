// Hearth Budget — the app itself: a tiny store, a hash router and the
// wiring that makes every control work. No network at runtime: the data
// comes from data.js, and edits are kept in localStorage on this device.
const STORE_KEY = "hearth-budget-v1";

function deepCopy(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadStore() {
  const base = deepCopy(HEARTH_DATA);
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
  if (saved) {
    if (Array.isArray(saved.transactions)) base.transactions = saved.transactions;
    if (Array.isArray(saved.categories)) base.categories = saved.categories;
    if (Array.isArray(saved.goals)) base.goals = saved.goals;
  }
  return base;
}

const store = loadStore();

store.save = function () {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      transactions: store.transactions,
      categories: store.categories,
      goals: store.goals
    }));
  } catch (e) { /* private mode: the page still works for this visit */ }
};

store.totalIncome = function () {
  return store.income.reduce((s, i) => s + i.amount, 0);
};

store.totalSpent = function () {
  return store.transactions.reduce((s, t) => s + t.amount, 0);
};

store.totalTransfers = function () {
  return store.transfers.reduce((s, t) => s + t.amount, 0);
};

store.spentByCategory = function (id) {
  return store.transactions.filter(t => t.category === id).reduce((s, t) => s + t.amount, 0);
};

store.categoryName = function (id) {
  const c = store.categories.find(x => x.id === id);
  return c ? c.name : id;
};

// Keep November's row in the history table in step with the live totals.
store.syncHistory = function () {
  const row = store.history.find(h => h.month === "Nov 2026");
  if (row) row.spent = Math.round(store.totalSpent() * 100) / 100;
};

// ---- Router ------------------------------------------------------------
const routes = {
  "": () => renderDashboard(store),
  "transactions": () => renderTransactions(store, txFilter),
  "budgets": () => renderBudgets(store),
  "goals": () => renderGoals(store),
  "history": () => renderHistory(store)
};

const txFilter = { category: "", query: "", editing: null };

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  return routes[hash] ? hash : "";
}

function render() {
  const route = currentRoute();
  document.querySelectorAll("nav a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#/" + route);
  });
  const view = document.getElementById("view");
  view.innerHTML = routes[route]();
  const titles = { "": "Dashboard", "transactions": "Transactions", "budgets": "Budgets", "goals": "Savings goals", "history": "Monthly history" };
  document.title = "Hearth Budget — " + titles[route];
  window.scrollTo(0, 0);
}

// ---- Controls ----------------------------------------------------------
// One delegated listener handles every button and form on the site.
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.getAttribute("data-action");
  const id = button.getAttribute("data-id");
  if (action === "delete-tx") {
    store.transactions = store.transactions.filter(t => t.id !== id);
    if (txFilter.editing === id) txFilter.editing = null;
    store.syncHistory(); store.save(); render();
  }
  if (action === "edit-tx") {
    txFilter.editing = id;
    render();
    const payee = document.querySelector('#tx-form input[name="payee"]');
    if (payee) payee.focus();
  }
  if (action === "cancel-edit") {
    txFilter.editing = null;
    render();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.id === "tx-form") {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Math.round(Number(data.get("amount")) * 100) / 100;
    if (!amount || amount <= 0) return;
    const entry = {
      id: txFilter.editing || ("t-" + Date.now()),
      date: String(data.get("date")),
      payee: String(data.get("payee")).trim(),
      category: String(data.get("category")),
      amount,
      note: String(data.get("note") || "").trim()
    };
    if (txFilter.editing) {
      const i = store.transactions.findIndex(t => t.id === txFilter.editing);
      if (i >= 0) store.transactions[i] = entry;
      txFilter.editing = null;
    } else {
      store.transactions.push(entry);
    }
    store.syncHistory(); store.save(); render();
  }
  if (form.classList.contains("limit-form")) {
    event.preventDefault();
    const data = new FormData(form);
    const limit = Math.round(Number(data.get("limit")));
    const cat = store.categories.find(c => c.id === form.getAttribute("data-category"));
    if (cat && limit >= 0) { cat.budget = limit; store.save(); render(); }
  }
  if (form.classList.contains("goal-form")) {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Math.round(Number(data.get("amount")));
    const goal = store.goals.find(g => g.id === form.getAttribute("data-goal"));
    if (goal && amount > 0) { goal.saved += amount; store.save(); render(); }
  }
  if (form.id === "goal-new") {
    event.preventDefault();
    const data = new FormData(form);
    const target = Math.round(Number(data.get("target")));
    if (!target || target <= 0) return;
    store.goals.push({
      id: "goal-" + Date.now(),
      name: String(data.get("name")).trim(),
      target,
      saved: 0,
      note: String(data.get("note") || "").trim() || "A new goal for the family."
    });
    store.save(); render();
  }
});

// Filters on the Transactions page re-render as you type or pick.
document.addEventListener("input", (event) => {
  if (event.target.id === "filter-query") { txFilter.query = event.target.value; render(); restoreFilterFocus("filter-query"); }
});
document.addEventListener("change", (event) => {
  if (event.target.id === "filter-category") { txFilter.category = event.target.value; render(); restoreFilterFocus("filter-category"); }
});

function restoreFilterFocus(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.focus();
  if (el.type === "search" || el.tagName === "INPUT") {
    const end = el.value.length;
    try { el.setSelectionRange(end, end); } catch (e) { /* some inputs have no caret */ }
  }
}

window.addEventListener("hashchange", render);
render();
