export function compute({ radiusMm, branFactor, tempC, soakFrac }) {
  const R = Math.max(0.5, Number(radiusMm)) * 1e-3; // m grain half-thickness
  const bran = Math.max(0.15, Math.min(1.0, Number(branFactor))); // 1.0 white, 0.38 brown
  const Tk = Math.max(335, Number(tempC) + 273.15); // K water temp (>62 C gelatinization)
  const soak = Math.max(0, Math.min(0.6, Number(soakFrac))); // pre-soak fraction
  const d100 = 4.2e-10; // m^2/s effective moisture diffusivity in white rice at 100 C
  const arrh = Math.exp(-4800 * (1 / Tk - 1 / 373.15)); // Ea/R ~ 4800 K (Suzuki 1976)
  const dEff = d100 * bran * arrh;
  const cookMin = ((1 - soak) * 0.35 * R * R) / (dEff * 60); // Fo_crit ~ 0.35 for core hydration
  const stoveEnergyKwh = (cookMin / 60) * 0.65; // ~650 W simmer burner
  return { cookMin, dEffE10: dEff * 1e10, arrh, stoveEnergyKwh };
}
