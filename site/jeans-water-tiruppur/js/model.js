export function denimWater(stages, { zldRecovery = 0.90 } = {}) {
  const rows = stages.map((s) => {
    const net = s.zld_applicable ? s.litres * (1 - zldRecovery) : s.litres;
    return { ...s, net, saved: s.litres - net };
  });
  const baseTotal = stages.reduce((a, s) => a + s.litres, 0);
  const netTotal = rows.reduce((a, r) => a + r.net, 0);
  const factoryBase = stages.filter((s) => s.zld_applicable).reduce((a, s) => a + s.litres, 0);
  const factorySaved = baseTotal - netTotal;
  return { rows, baseTotal, netTotal, factoryBase, factorySaved, fieldSharePct: (stages[0].litres / baseTotal) * 100, totalCutPct: (factorySaved / baseTotal) * 100 };
}
