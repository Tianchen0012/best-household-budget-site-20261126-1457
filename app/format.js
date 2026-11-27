// Hearth Budget — small formatting helpers used by every view.
// Money is always shown as dollars and cents; dates as "Nov 4" style.
function money(amount) {
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);
  return sign + "$" + abs.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function moneyShort(amount) {
  if (Math.abs(amount) >= 1000) return "$" + (amount / 1000).toFixed(1) + "k";
  return "$" + Math.round(amount);
}

function shortDate(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const parts = iso.split("-");
  return months[Number(parts[1]) - 1] + " " + Number(parts[2]);
}

function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

// A whole-number percent with one decimal kept for bars that need it.
// Used for the savings-rate column in the history table.
function pctOne(part, whole) {
  if (!whole) return "0.0";
  return ((part / whole) * 100).toFixed(1);
}

// Escape text that came from a form field before it goes into the page.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// "Nov 2026" style label for the month key "2026-11".
function monthName(key) {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const parts = key.split("-");
  return months[Number(parts[1]) - 1] + " " + parts[0];
}
