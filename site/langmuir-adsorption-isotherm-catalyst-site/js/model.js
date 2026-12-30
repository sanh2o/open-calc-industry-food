export function compute({ pressBar = 2.0, kPerBar = 0.5 } = {}) {
  const P = Math.max(0.01, Number.isFinite(Number(pressBar)) ? Number(pressBar) : 2.0);
  const K = Math.max(0.05, Number.isFinite(Number(kPerBar)) ? Number(kPerBar) : 0.5);
  const kp = K * P;
  const coverPct = (kp / (1 + kp)) * 100;
  return { coverPct, emptyPct: 100 - coverPct, pHalfBar: 1 / K };
}
