export function compute({ stages = 5, eFactor = 1.8 } = {}) {
  const N = Math.max(1, Math.min(20, Math.round(Number.isFinite(Number(stages)) ? Number(stages) : 5)));
  const E = Math.max(0.2, Math.min(6.0, Number.isFinite(Number(eFactor)) ? Number(eFactor) : 1.8));
  // Exact Kremser fraction unrecovered: slip = (E - 1) / (E^(N+1) - 1); at E=1 => 1/(N+1)
  const slipFrac = Math.abs(E - 1) < 1e-6 ? 1 / (N + 1) : (E - 1) / (Math.pow(E, N + 1) - 1);
  const recovPct = (1 - slipFrac) * 100;
  return { recovPct, slipPct: slipFrac * 100, stages: N, factorVs1: slipFrac > 0 ? (1 / (1 + E)) / slipFrac : 1000 };
}
