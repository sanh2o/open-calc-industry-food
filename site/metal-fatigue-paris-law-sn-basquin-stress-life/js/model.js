export function compute({ stressMpa, refStressMpa, slopeExp, overloadPct }) {
  const sig = Math.max(20, Number(stressMpa));
  const sig6 = Math.max(40, Number(refStressMpa)); // 10^6 cycle fatigue strength
  const m = Math.max(4, Math.min(16, Number(slopeExp))); // -1/b Basquin exponent
  const ov = Math.max(0, Number(overloadPct)) / 100;
  const baseCycles = 1e6 * Math.pow(sig6 / sig, m);
  const sigOver = sig * (1 + ov);
  const overCycles = 1e6 * Math.pow(sig6 / sigOver, m);
  const lifeRetained = Math.pow(1 + ov, -m);
  const lifeCutX = Math.pow(1 + ov, m);
  return { baseCycles, overCycles, lifeRetained, lifeCutX };
}
