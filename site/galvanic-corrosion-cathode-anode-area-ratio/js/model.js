export function compute({ areaRatio, baseRateMmYr, thicknessMm }) {
  const ratio = Math.max(0, Number(areaRatio)); // cathode / anode area ratio Ac / Aa
  const r0 = Math.max(0.01, Number(baseRateMmYr)); // uncoupled corrosion rate mm/yr
  const thick = Math.max(0.2, Number(thicknessMm)); // critical anode thickness mm
  const accelFactor = 1 + ratio; // oxygen-diffusion-limited mixed potential
  const galvRateMmYr = r0 * accelFactor;
  const lifeYears = thick / galvRateMmYr;
  const lifeDays = lifeYears * 365.25;
  return { accelFactor, galvRateMmYr, lifeYears, lifeDays };
}
