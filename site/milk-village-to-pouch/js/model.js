export function chainEnergy(stages, { bmcMult = 1.0, gridRsKwh = 8.0 } = {}) {
  const rows = stages.map((s) => {
    const kwh = s.id === 'bmc' ? s.kwh_l * bmcMult : s.kwh_l;
    return { ...s, kwh, costRs: kwh * gridRsKwh };
  });
  const totalKwh = rows.reduce((a, r) => a + r.kwh, 0);
  const bmcSharePct = (rows[0].kwh / Math.max(1e-6, totalKwh)) * 100;
  return { rows: rows.map((r) => ({ ...r, sharePct: (r.kwh / totalKwh) * 100 })), totalKwh, totalCostRs: totalKwh * gridRsKwh, bmcSharePct };
}
