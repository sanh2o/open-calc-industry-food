export function compute({ uClean = 2500, rfE4 = 2 } = {}) {
  const u0 = Math.max(100, Number(uClean) || 2500);
  const rf = Math.max(0, Number(rfE4) || 0) * 1e-4; // m2*K/W
  const rTotal = 1 / u0 + rf;
  const uFouled = 1 / rTotal;
  const lossPct = ((u0 - uFouled) / u0) * 100;
  const areaMult = u0 / uFouled;
  return { uFouled, lossPct: lossPct === 0 ? 0 : lossPct, areaMult, rfSharePct: (rf / rTotal) * 100 };
}
