export function compute({ tempC, targetMatCd }) {
  const T = Number(tempC);
  const target = Math.max(20, Number(targetMatCd));
  const T0 = -10; // ASTM C1074 Nurse-Saul datum (°C)
  const rateCdPerDay = Math.max(0.5, T - T0);
  const daysToTarget = target / rateCdPerDay;
  // Plowman logarithmic strength % of 28d @ 20C (28*30 = 840 °C*d)
  const plowmanAt7d = Math.max(0, Math.min(120, 32 * Math.log10(rateCdPerDay * 7) + 8));
  return { rateCdPerDay, daysToTarget, hoursToTarget: daysToTarget * 24, plowmanAt7d };
}
