export function compute({ pressMpa = 300 } = {}) {
  const P = Math.max(1, Number.isFinite(Number(pressMpa)) ? Number(pressMpa) : 300);
  const startRho = 60; // % loose tap density
  // Cooper-Eaton fractional pore elimination V* = a1*exp(-k1/P) + a2*exp(-k2/P)
  const vStar = 0.55 * Math.exp(-80 / P) + 0.45 * Math.exp(-500 / P);
  const relDensityPct = startRho + (100 - startRho) * vStar;
  const porosityPct = 100 - relDensityPct;
  return { relDensityPct, porosityPct, vStarPct: vStar * 100, densGainPp: relDensityPct - startRho };
}
