export function compute({ expN = 0.22, kMpa = 530 } = {}) {
  const n = Math.max(0.03, Math.min(0.75, Number.isFinite(Number(expN)) ? Number(expN) : 0.22));
  const K = Math.max(100, Number.isFinite(Number(kMpa)) ? Number(kMpa) : 530);
  const trueNeckPct = n * 100;
  const engElongPct = (Math.exp(n) - 1) * 100;
  const trueStressMpa = K * Math.pow(n, n);
  const engUtsMpa = trueStressMpa * Math.exp(-n);
  return { engElongPct, trueNeckPct, trueStressMpa, engUtsMpa };
}
