export function compute({ tempC = 121.1, holdMin = 3 } = {}) {
  const T = Math.max(95, Math.min(150, Number.isFinite(Number(tempC)) ? Number(tempC) : 121.1));
  const t = Math.max(0.01, Number.isFinite(Number(holdMin)) ? Number(holdMin) : 3);
  const lethalRate = Math.pow(10, (T - 121.1) / 10);
  const f0Min = t * lethalRate;
  const minFor12D = 3.0 / lethalRate; // F0=3.0 min target (C. botulinum D121 ≈ 0.21-0.25 min)
  return { f0Min, lethalRate, minFor12D, logKills: f0Min / 0.25 };
}
