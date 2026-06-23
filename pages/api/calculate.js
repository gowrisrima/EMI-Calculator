// Backend route: computes EMI, total interest, and full amortization ledger.
// Kept server-side so the math (and any future business logic, like rate
// validation or rounding rules) lives in one trusted place.

function round2(n) {
  return Math.round(n * 100) / 100;
}

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const { principal, annualRate, tenureMonths } = req.body || {};

  const p = Number(principal);
  const r = Number(annualRate);
  const n = Number(tenureMonths);

  if (!Number.isFinite(p) || p <= 0) {
    return res.status(400).json({ error: "Loan amount must be a positive number." });
  }
  if (!Number.isFinite(r) || r < 0) {
    return res.status(400).json({ error: "Interest rate must be zero or a positive number." });
  }
  if (!Number.isFinite(n) || n <= 0 || Math.round(n) !== n) {
    return res.status(400).json({ error: "Tenure must be a whole number of months." });
  }

  const monthlyRate = r / 12 / 100;

  let emi;
  if (monthlyRate === 0) {
    emi = p / n;
  } else {
    const factor = Math.pow(1 + monthlyRate, n);
    emi = (p * monthlyRate * factor) / (factor - 1);
  }

  let balance = p;
  const schedule = [];
  let totalInterest = 0;

  for (let month = 1; month <= n; month++) {
    const interestPortion = balance * monthlyRate;
    let principalPortion = emi - interestPortion;

    // Last installment absorbs rounding so the balance lands exactly on 0.
    if (month === n) {
      principalPortion = balance;
    }

    balance = round2(balance - principalPortion);
    totalInterest += interestPortion;

    schedule.push({
      month,
      emi: round2(month === n ? interestPortion + principalPortion : emi),
      principal: round2(principalPortion),
      interest: round2(interestPortion),
      balance: balance < 0.01 ? 0 : balance,
    });
  }

  return res.status(200).json({
    emi: round2(emi),
    totalInterest: round2(totalInterest),
    totalPayment: round2(p + totalInterest),
    principal: p,
    annualRate: r,
    tenureMonths: n,
    schedule,
  });
}
