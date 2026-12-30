export function compute({ strainPct = 1.0, ductility = 0.50, expC = -0.50 } = {}) {
  const eps = Math.max(0.001, (Number.isFinite(Number(strainPct)) ? Number(strainPct) : 1.0) / 100);
  const ef = Math.max(0.1, Number.isFinite(Number(ductility)) ? Number(ductility) : 0.50);
  const c = Math.min(-0.3, Math.max(-0.8, Number.isFinite(Number(expC)) ? Number(expC) : -0.50));
  const twoNf = Math.pow(eps / ef, 1 / c);
  const cyclesNf = twoNf / 2;
  return { cyclesNf, logCycles: Math.log10(Math.max(1, cyclesNf)), reversals: twoNf };
}
