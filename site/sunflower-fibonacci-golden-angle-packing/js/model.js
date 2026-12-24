export const GOLDEN_ANGLE = 360 * (1 - 2 / (1 + Math.sqrt(5)));
export function vogelPoints(count, angleDeg = GOLDEN_ANGLE) {
  const rad = (angleDeg * Math.PI) / 180;
  const pts = [];
  for (let n = 1; n <= count; n++) {
    const r = Math.sqrt(n / count);
    const th = n * rad;
    pts.push({ x: r * Math.cos(th), y: r * Math.sin(th) });
  }
  return pts;
}
export function packingScore(count, angleDeg) {
  const pts = vogelPoints(count, angleDeg);
  let sumMin = 0;
  for (let i = 0; i < pts.length; i++) {
    let best = 99;
    for (let j = Math.max(0, i - 30); j < Math.min(pts.length, i + 30); j++) {
      if (i === j) continue;
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const d = Math.hypot(dx, dy);
      if (d < best) best = d;
    }
    sumMin += best;
  }
  return sumMin / pts.length;
}
