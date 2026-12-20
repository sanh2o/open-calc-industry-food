export function recoverableGold(s, { recOverride = null, auUsdG = 82 } = {}) {
  const rec = recOverride !== null ? recOverride : s.recovery;
  const gPerT = s.au_g_t * rec;
  const usdPerT = gPerT * auUsdG;
  const tonnesRockPerG = 1 / Math.max(0.01, gPerT);
  return { ...s, rec, gPerT, usdPerT, tonnesRockPerG };
}
