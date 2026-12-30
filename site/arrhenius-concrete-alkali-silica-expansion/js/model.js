export function compute({ tempC = 80, eaKj = 50 } = {}) {
  const T = Math.max(273.15, (Number(tempC) || 80) + 273.15);
  const Tref = 293.15; // 20 C reference
  const Ea = Math.max(20, Number(eaKj) || 50) * 1000; // J/mol
  const R = 8.31446;
  const accel = Math.exp((Ea / R) * (1 / Tref - 1 / T));
  const fieldDaysPerLab14 = 14 * accel;
  const fieldYearsPerLab14 = fieldDaysPerLab14 / 365.25;
  return { accel, fieldDaysPerLab14, fieldYearsPerLab14, daysTo10Yr: (3652.5) / accel };
}
