# LedgerEMI — Free EMI / Loan Calculator

A small, real tool: enter a loan amount, interest rate, and tenure, and get
the exact monthly EMI plus a full month-by-month repayment ledger (principal
vs. interest breakdown, running balance). The math runs on a server-side API
route (`/api/calculate`), so the frontend never duplicates the calculation
logic — it just renders what the backend computes.

Built with Next.js (free, deploys on Vercel's Hobby plan, $0).

## Before you deploy — do this first

Open `pages/index.js` and replace these two lines near the top with your
**real, reachable** name and email (Digital Heroes requires this to be
visible on the page and will use it to contact you):

```js
const YOUR_NAME = "Your Full Name";
const YOUR_EMAIL = "your.email@example.com";
```

## Run it locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Push to GitHub (free, public repo)

```bash
git init
git add .
git commit -m "EMI loan calculator"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Create the empty repo first on github.com (set it to **Public**), then run
the commands above with your repo's URL.

## Deploy to Vercel (free Hobby plan, $0)

1. Go to vercel.com → sign in with GitHub (free).
2. Click "Add New… → Project" and import this GitHub repo.
3. Leave all settings as default (Next.js is auto-detected) and click Deploy.
4. No credit card is required for the Hobby plan — if it ever asks for one,
   stop and check you're on the free plan, not a paid one.
5. Copy the live `.vercel.app` URL Vercel gives you — that's your submission
   link.

## What's inside

- `pages/index.js` — the frontend: a form (loan amount, rate, tenure) and a
  results panel (EMI, totals, principal/interest split, full schedule table).
- `pages/api/calculate.js` — the backend: validates input, runs the
  amortization math, and returns the EMI + full schedule as JSON.
- `styles/globals.css` — all styling, no external UI framework needed.

## Why I built this

I've personally used EMI calculators when comparing home and personal loan
offers from different banks — most either hide the full repayment schedule
behind a paywall/signup or only show the monthly number without the
principal-vs-interest breakdown, which is the part that actually matters
when comparing two loans with different tenures. This gives the full picture
for free, with no signup.
