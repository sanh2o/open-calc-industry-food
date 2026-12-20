export function valueAdd(items, { localBoost = 1.0 } = {}) {
  const rows = items.map((x) => {
    const share = x.id === 'assembly' ? x.india_share : Math.min(1, x.india_share * localBoost);
    return { ...x, effShare: share, indiaUsd: x.usd * share, importUsd: x.usd * (1 - share) };
  });
  const totalUsd = rows.reduce((a, r) => a + r.usd, 0);
  const indiaUsd = rows.reduce((a, r) => a + r.indiaUsd, 0);
  return { rows, totalUsd, indiaUsd, importUsd: totalUsd - indiaUsd, domesticPct: (indiaUsd / Math.max(1, totalUsd)) * 100 };
}
