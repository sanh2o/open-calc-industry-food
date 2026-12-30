export function compute({ frac1Pct = 30, frac2Pct = 40, frac3Pct = 0 } = {}) {
  const f1 = Math.max(0, Number.isFinite(Number(frac1Pct)) ? Number(frac1Pct) : 30) / 100;
  const f2 = Math.max(0, Number.isFinite(Number(frac2Pct)) ? Number(frac2Pct) : 40) / 100;
  const f3 = Math.max(0, Number.isFinite(Number(frac3Pct)) ? Number(frac3Pct) : 0) / 100;
  const damageSum = f1 + f2 + f3;
  const remainPct = Math.max(0, (1 - damageSum) * 100);
  const failed = damageSum >= 1.0 ? 1 : 0;
  return { damageSum, damagePct: damageSum * 100, remainPct, failed };
}
