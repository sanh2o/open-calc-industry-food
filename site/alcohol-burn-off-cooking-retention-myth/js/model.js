export function retainPct(min) {
  const pts = [[0, 100], [15, 40], [30, 35], [60, 25], [120, 10], [150, 5]];
  if (min <= 0) return 100;
  if (min >= 150) return 5;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    if (min >= x0 && min <= x1) return y0 + (y1 - y0) * ((min - x0) / (x1 - x0));
  }
  return 5;
}
export function pureEthanolMl(volMl, abvPct, simmerMin) {
  return Math.max(0, volMl) * (abvPct / 100) * (retainPct(simmerMin) / 100);
}
