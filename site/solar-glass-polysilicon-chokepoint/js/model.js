export function chainMetrics(steps, { localMult = 1.35 } = {}) {
  const totalCapexGw = steps.reduce((a, s) => a + s.capex_m_gw, 0);
  const rows = steps.map((s) => ({
    ...s,
    nonCnShare: 100 - s.cn_share,
    capexSharePct: (s.capex_m_gw / totalCapexGw) * 100,
    localCostAddPct: (s.cost_share / 100) * (localMult - 1) * 100,
  }));
  const maxStep = rows.reduce((a, b) => (b.cn_share > a.cn_share ? b : a));
  const totalPremiumPct = rows.reduce((a, r) => a + r.localCostAddPct, 0);
  return { rows, totalCapexGw, maxStep, totalPremiumPct };
}
