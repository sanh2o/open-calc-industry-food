export function compute({ sigma0Mpa, kyMpaUm, grainUm }) {
  const s0 = Math.max(5, Number(sigma0Mpa));
  const ky = Math.max(20, Number(kyMpaUm)); // MPa * sqrt(um)
  const d = Math.max(0.2, Number(grainUm)); // um
  const gbGainMpa = ky / Math.sqrt(d);
  const yieldMpa = s0 + gbGainMpa;
  const gbShare = gbGainMpa / yieldMpa;
  const coarse100Mpa = s0 + ky / 10; // reference 100 um coarse grain
  const gainVsCoarse = yieldMpa / coarse100Mpa;
  return { yieldMpa, gbGainMpa, gbShare, gainVsCoarse };
}
