export function compute({ concMgL = 5, kAff = 0.2, qMax = 100 } = {}) {
  const C = Math.max(0.05, Number(concMgL) || 5);
  const K = Math.max(0.02, Number(kAff) || 0.2);
  const qm = Math.max(10, Number(qMax) || 100);
  const theta = (K * C) / (1 + K * C);
  const qMgG = qm * theta;
  const carbonGPerL = C / Math.max(0.01, qMgG); // g carbon to hold 1 L of pollutant load at eq.
  return { thetaPct: theta * 100, qMgG, freePct: (1 - theta) * 100, carbonGPerL };
}
