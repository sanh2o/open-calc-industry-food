export function simFishery(d, quotaPctMsy, { years = d.years } = {}) {
  const msy = (d.r * d.K) / 4;
  const harvest = msy * (quotaPctMsy / 100);
  let B = d.B0;
  const series = [B];
  let collapseYr = null;
  for (let y = 1; y <= years; y++) {
    const growth = d.r * B * (1 - B / d.K);
    B = Math.max(0, B + growth - harvest);
    series.push(B);
    if (collapseYr === null && B < 0.05 * d.K) collapseYr = y;
  }
  return { quotaPctMsy, msy, harvest, finalB: B, finalPctK: (B / d.K) * 100, collapseYr, series };
}
