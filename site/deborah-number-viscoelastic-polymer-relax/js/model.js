export function compute({ logTau = 0, logObs = -2 } = {}) {
  const lt = Number(logTau) || 0;
  const lo = Number(logObs) || 0;
  const logDe = lt - lo;
  const de = Math.pow(10, Math.max(-12, Math.min(12, logDe)));
  // 1=fluid (De<0.1), 2=viscoelastic (0.1..10), 3=solid (De>10)
  const regimeCode = de < 0.1 ? 1 : (de <= 10 ? 2 : 3);
  return { logDe, de, regimeCode, solidSharePct: (de / (1 + de)) * 100 };
}
