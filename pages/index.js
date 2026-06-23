import { useState } from "react";
import Head from "next/head";

// name and email visible on the page.
const YOUR_NAME = "Srimathi Elango";
const YOUR_EMAIL = "gowrisrima2005@gmail.com";

const inr = (n) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

export default function Home() {
  const [principal, setPrincipal] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCalculate(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          principal,
          annualRate: rate,
          tenureMonths: tenureYears * 12,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setResult(null);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Could not reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const principalPct = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  return (
    <>
      <Head>
        <title>EMI Loan Calculator — Built for Digital Heroes</title>
        <meta
          name="description"
          content="A free, accurate EMI calculator for home, car, and personal loans. See your monthly installment and full repayment ledger instantly."
        />
      </Head>
      <main className="page">
        <header className="masthead">
          <div className="brand">
            Ledger<span>EMI</span>
          </div>
          <div className="tagline">Loan installment, worked out properly</div>
        </header>

        <section className="hero">
          <h1>
            Know your EMI <em>before</em> the bank tells you.
          </h1>
          <p>
            Enter the loan amount, rate, and tenure. This works the same math
            a bank uses internally — principal, interest, and a full
            month-by-month repayment ledger — so there are no surprises later.
          </p>
        </section>

        <section className="ledger">
          <div className="ledger-grid">
            <form className="ledger-form" onSubmit={handleCalculate}>
              <div className="eyebrow">01 — Loan details</div>

              <div className="field">
                <label htmlFor="principal">Loan amount</label>
                <div className="input-wrap">
                  <span className="prefix">₹</span>
                  <input
                    id="principal"
                    type="number"
                    min="1000"
                    step="1000"
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    required
                  />
                </div>
                <input
                  type="range"
                  min="50000"
                  max="20000000"
                  step="10000"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label htmlFor="rate">Annual interest rate</label>
                <div className="input-wrap">
                  <input
                    id="rate"
                    type="number"
                    min="0"
                    max="36"
                    step="0.05"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    required
                  />
                  <span className="prefix">%</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="24"
                  step="0.05"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                />
              </div>

              <div className="field">
                <label htmlFor="tenure">Tenure</label>
                <div className="input-wrap">
                  <input
                    id="tenure"
                    type="number"
                    min="1"
                    max="40"
                    step="1"
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    required
                  />
                  <span className="prefix">yrs</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                />
                <div className="hint">{tenureYears * 12} monthly installments</div>
              </div>

              <button className="calc-btn" type="submit" disabled={loading}>
                {loading ? "Calculating…" : "Calculate EMI"}
              </button>

              {error && <div className="error-box">⚠ {error}</div>}
            </form>

            <div className="ledger-result">
              <div className="eyebrow">02 — Repayment ledger</div>

              {!result && !error && (
                <div className="placeholder">
                  Fill in the form and press
                  <br />
                  "Calculate EMI" to see your ledger.
                </div>
              )}

              {result && (
                <>
                  <div className="result-headline">
                    <div className="emi-value">₹{inr(result.emi)}</div>
                    <div className="emi-label">per month, for {result.tenureMonths} months</div>
                  </div>

                  <div className="stat-row">
                    <div className="stat">
                      <div className="stat-value">₹{inr(result.totalInterest)}</div>
                      <div className="stat-label">Total interest</div>
                    </div>
                    <div className="stat">
                      <div className="stat-value">₹{inr(result.totalPayment)}</div>
                      <div className="stat-label">Total repayment</div>
                    </div>
                  </div>

                  <div className="bar">
                    <div
                      className="principal-seg"
                      style={{ width: `${principalPct}%` }}
                    />
                    <div
                      className="interest-seg"
                      style={{ width: `${100 - principalPct}%` }}
                    />
                  </div>
                  <div className="legend">
                    <span>
                      <span className="dot" style={{ background: "var(--ink)" }} />
                      Principal
                    </span>
                    <span>
                      <span className="dot" style={{ background: "var(--gold)" }} />
                      Interest
                    </span>
                  </div>

                  <div className="schedule-wrap">
                    <table className="schedule">
                      <thead>
                        <tr>
                          <th>Month</th>
                          <th>EMI</th>
                          <th>Principal</th>
                          <th>Interest</th>
                          <th>Balance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.schedule.map((row) => (
                          <tr key={row.month}>
                            <td>{row.month}</td>
                            <td>{inr(row.emi)}</td>
                            <td>{inr(row.principal)}</td>
                            <td>{inr(row.interest)}</td>
                            <td>{inr(row.balance)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <footer className="footer-strip">
          <div className="identity">
            <span className="name">{YOUR_NAME}</span>
            <br />
            <a href={`mailto:${YOUR_EMAIL}`}>{YOUR_EMAIL}</a>
          </div>
          <a
            className="built-for-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built for Digital Heroes
          </a>
        </footer>
      </main>
    </>
  );
}
