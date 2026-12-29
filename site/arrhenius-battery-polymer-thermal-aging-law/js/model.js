export function compute({ tempC, refC, eaEv, baseYrs }) {
  const T = Number(tempC) + 273.15;
  const Tref = Number(refC) + 273.15;
  const Ea = Math.max(0.2, Number(eaEv));
  const kb = 8.617333262e-5; // eV/K
  const accelFactor = Math.exp((Ea / kb) * (1 / Tref - 1 / T));
  const effLifeYrs = Math.max(0.001, Number(baseYrs) / accelFactor);
  const tenDegFactor = Math.exp((Ea / kb) * (1 / Tref - 1 / (Tref + 10)));
  return { accelFactor, effLifeYrs, tenDegFactor };
}
