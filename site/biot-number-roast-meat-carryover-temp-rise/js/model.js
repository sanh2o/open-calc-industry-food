export function compute({ halfThickMm, hCoeff, kCond }) {
  const L = Math.max(0.001, Number(halfThickMm) / 1000); // meters
  const h = Math.max(5, Number(hCoeff)); // W/m2/K
  const k = Math.max(0.1, Number(kCond)); // W/m/K
  const biot = (h * L) / k;
  const lumpedValid = biot < 0.1 ? 1 : 0;
  // Illustrative carryover core temp rise (°C) for 180 C oven -> 55 C center pull
  const carryoverC = Math.min(14, 0.9 * Math.log(1 + biot * 8) * (halfThickMm / 5));
  return { biot, lumpedValid, carryoverC, gradientPct: (biot / (1 + biot)) * 100 };
}
