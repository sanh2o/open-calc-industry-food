export function compute({ holeMm, pressBarG, elecUsdKwh, hoursYr }) {
  const d = Math.max(0.2, Number(holeMm)) * 1e-3; // m orifice diameter
  const Pg = Math.max(2, Number(pressBarG)); // bar gauge
  const rate = Math.max(0.02, Number(elecUsdKwh)); // $/kWh
  const hrs = Math.max(100, Number(hoursYr)); // pressurized hours/yr
  const Patm = 101325; // Pa
  const Pabs = (Pg + 1.01325) * 1e5; // Pa
  const area = Math.PI * (d / 2) * (d / 2); // m^2
  const cd = 0.65; // sharp-edged leak discharge coefficient
  // Exact isentropic choked sonic flow constant for air (gamma=1.4, R=287, T0=293.15 K)
  const kSonic = Math.sqrt((1.4 / (287 * 293.15)) * Math.pow(2 / 2.4, 2.4 / 0.4)); // 0.0023608
  const mdot = cd * area * Pabs * kSonic; // kg/s
  const flowLs = (mdot / 1.204) * 1000; // L/s Free Air Delivery (FAD)
  // Polytropic rotary-screw compressor power (n=1.35, overall wire-to-air eff=0.65)
  const pr = Pabs / Patm;
  const n = 1.35, eta = 0.65;
  const powerKw = ((flowLs / 1000) * Patm * (n / (n - 1)) * (Math.pow(pr, (n - 1) / n) - 1)) / (eta * 1000);
  const annualKwh = powerKw * hrs;
  const annualUsd = annualKwh * rate;
  return { flowLs, powerKw, annualKwh, annualUsd };
}
