import React, { useMemo, useState } from 'react';
import styles from '../../../styles/EmiCalculator.module.css';

const formatAed = (value) =>
  `AED ${Math.round(value).toLocaleString('en-US')}`;

const calculateEmi = (principal, annualRate, years) => {
  const months = years * 12;
  if (!principal || !months) return { emi: 0, total: 0, interest: 0 };

  const monthlyRate = annualRate / 12 / 100;
  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
  const total = emi * months;

  return { emi, total, interest: total - principal };
};

const fill = (value, min, max) => {
  const pct = ((value - min) / (max - min)) * 100;
  return `linear-gradient(to right, #c59b57 0%, #c59b57 ${pct}%, rgba(255,255,255,0.14) ${pct}%)`;
};

const EmiCalculator = () => {
  const [amount, setAmount] = useState(1500000);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(20);

  const { emi, total, interest } = useMemo(
    () => calculateEmi(amount, rate, years),
    [amount, rate, years]
  );
  const principalShare = total ? Math.round((amount / total) * 100) : 100;

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={styles.eyebrow}>SMART MORTGAGE PLANNER</span>
        <h3 className={styles.title}>Plan Your Monthly Investment</h3>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>
          Loan amount <strong>{formatAed(amount)}</strong>
        </span>
        <input
          type="range"
          min="200000"
          max="20000000"
          step="50000"
          value={amount}
          style={{ background: fill(amount, 200000, 20000000) }}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label="Loan amount"
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>
          Interest rate <strong>{rate.toFixed(1)}% p.a.</strong>
        </span>
        <input
          type="range"
          min="2"
          max="10"
          step="0.1"
          value={rate}
          style={{ background: fill(rate, 2, 10) }}
          onChange={(e) => setRate(Number(e.target.value))}
          aria-label="Interest rate"
        />
      </label>

      <label className={styles.field}>
        <span className={styles.label}>
          Tenure <strong>{years} years</strong>
        </span>
        <input
          type="range"
          min="5"
          max="25"
          step="1"
          value={years}
          style={{ background: fill(years, 5, 25) }}
          onChange={(e) => setYears(Number(e.target.value))}
          aria-label="Tenure"
        />
      </label>

      <div className={styles.result}>
        <div>
          <span>Estimated monthly EMI</span>
          <strong>{formatAed(emi)}</strong>
        </div>
        <span className={styles.calcIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
          </svg>
        </span>
      </div>

      <div className={styles.breakdown}>
        <span>Principal {principalShare}%</span>
        <span>Interest {formatAed(interest)}</span>
      </div>
    </div>
  );
};

export default EmiCalculator;
