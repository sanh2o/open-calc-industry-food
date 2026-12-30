export function compute({ tempC = 4, pressBar = 2.5 } = {}) {
  const T = (Number.isFinite(Number(tempC)) ? Number(tempC) : 4) + 273.15;
  const P = Math.max(0.0003, Number.isFinite(Number(pressBar)) ? Number(pressBar) : 2.5);
  // van 't Hoff CO2 solubility in water (g/L/bar): kH(298.15) = 1.45, dH/R = 2400 K
  const kH = 1.45 * Math.exp(2400 * (1 / T - 1 / 298.15));
  const co2GL = kH * P;
  const volCo2 = co2GL / 1.96; // "volumes of CO2" (soda standard ~3-4 vol)
  return { co2GL, volCo2, kH, pFor7gBar: 7.0 / kH };
}
