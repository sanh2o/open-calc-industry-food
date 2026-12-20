export function windowCapacity(d, days, { machinesK = null, haPerDay = null } = {}) {
  const mk = machinesK ?? d.machines_k;
  const rate = haPerDay ?? d.ha_per_machine_day;
  const capHaM = (mk * 1000 * rate * days) / 1e6;
  const coveragePct = Math.min(100, (capHaM / d.paddy_ha_m) * 100);
  const gapHaM = Math.max(0, d.paddy_ha_m - capHaM);
  const neededMachinesK = (d.paddy_ha_m * 1e6) / (rate * days * 1000);
  return { days, capHaM, coveragePct, gapHaM, neededMachinesK, shortageK: Math.max(0, neededMachinesK - mk) };
}
export function summarizeWindows(d, opts = {}) {
  return d.windows.map((w) => ({ ...w, ...windowCapacity(d, w.days, opts) }));
}
