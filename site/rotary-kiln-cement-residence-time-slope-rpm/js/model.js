export function compute({ lenM, diamM, slopeDeg, rpm, reposeDeg }) {
  const L = Math.max(5, Number(lenM));
  const D = Math.max(0.5, Number(diamM));
  const S = Math.max(0.5, Number(slopeDeg)); // degrees
  const N = Math.max(0.3, Number(rpm));
  const theta = Math.max(20, Math.min(50, Number(reposeDeg)));
  // US Bureau of Mines Sullivan (1927) empirical formula (minutes)
  const resMin = (1.77 * L * Math.sqrt(theta)) / (S * D * N);
  const axialSpeedMMin = L / resMin;
  const totalRevs = resMin * N;
  return { resMin, axialSpeedMMin, totalRevs };
}
