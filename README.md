# Hearth Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Tianchen0012/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Tianchen0012/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Hearth Budget is the Alder family's household budget site, built for the
[make.fun bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).
It is plain static files under `app/` — no build step, no network at runtime.

## What it does

- **Dashboard** — November 2026 at a glance: income, spending, savings and
  what is left; a donut of spending by category; budget warnings; the latest
  purchases; savings-goal progress.
- **Transactions** — every purchase, with a working add / edit / delete form,
  category filter and search. Totals everywhere update at once.
- **Budgets** — a monthly limit per category with a progress bar, remaining
  money, and an over-limit warning. Limits can be changed on the page.
- **Goals** — four savings goals with progress bars; add money to a goal or
  start a new one.
- **History** — income vs spending for January to November 2026 as a chart
  and a month-by-month table with savings rates.

All figures are the family's own, held in `app/data.js`. Changes are kept in
the browser's localStorage on the visitor's own device.

To check the hand-in yourself, run `main.ts` twice into two folders and
compare them — the outputs are byte-identical by construction.

## Run it

Serve `app/` with any static server, or open `app/index.html` directly.
To hand it in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Files

- `app/index.html` — the shell: header, navigation, and the mount point.
- `app/style.css` — the whole look: warm cream paper, deep green ink.
- `app/data.js` — the Alder family's November 2026 figures.
- `app/format.js` — money, date and percent formatting.
- `app/charts.js` — the donut and the monthly bar chart, drawn as SVG.
- `app/views.js` — the five pages: dashboard, transactions, budgets,
  goals and history.
- `app/main.js` — the store, the hash router and every control's wiring.
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  the output directory and writes `dossier.json`.
- `screenshots/` — four real renders of the site in a browser.
