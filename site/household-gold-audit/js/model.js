export function reconstructStock(d, { pre1950T = 4500, informalMult = 1.0, templeT = 3500 } = {}) {
  let running = pre1950T;
  const rows = d.decades.map((x) => {
    const netAdd = x.imports_t * informalMult + x.mining_t - x.losses_t;
    running += netAdd;
    return { ...x, netAdd, cumulativeTotalT: running };
  });
  const totalWithRbi = running;
  const householdT = Math.max(0, totalWithRbi - templeT - d.rbi_reserve_t);
  return { rows, totalWithRbi, householdT, lowBandT: householdT * 0.85, highBandT: householdT * 1.15, vsWgc25kDiffPct: ((householdT - 25000) / 25000) * 100 };
}
