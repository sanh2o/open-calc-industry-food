export function compute({ wcRatio, ageDays, airPct }) {
  const wc = Math.max(0.25, Math.min(0.95, Number(wcRatio)));
  const days = Math.max(1, Number(ageDays));
  const air = Math.max(0.5, Math.min(12, Number(airPct)));
  // Abrams (1918): 14,000 psi / 7^(w/c) = 96.53 MPa / 7^(w/c) at 28d, 2% air
  const fc28Base = 96.53 / Math.pow(7.0, wc);
  const ageFactor = Math.min(1.22, Math.max(0.25, 0.35 + 0.195 * Math.log(days)));
  const airFactor = Math.max(0.35, 1 - 0.05 * (air - 2.0));
  const fcMpa = fc28Base * ageFactor * airFactor;
  const fcPsi = fcMpa * 145.038;
  // Powers (1958) capillary porosity at ~80% hydration
  const capPorosity = Math.max(0.01, (wc - 0.36 * 0.80) / (wc + 0.32));
  const vs040 = fcMpa / (96.53 / Math.pow(7.0, 0.40));
  return { fcMpa, fcPsi, capPorosity, vs040 };
}
