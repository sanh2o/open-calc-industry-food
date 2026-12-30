export function compute({ loadRatio, rpm, expP }) {
  const pc = Math.max(0.15, Number(loadRatio)); // P / base_load
  const n = Math.max(100, Number(rpm));
  const p = Number(expP); // 3 for ball, 10/3 for roller
  // Calibrated so rated ball loadRatio=1.0 @ 1500 RPM => 20,000 hr (C/P = 12.16)
  const relLife = Math.pow(1 / pc, p);
  const lifeHr = 20000 * (1500 / n) * relLife;
  const lifeYr = lifeHr / 8760;
  return { relLife, lifeHr, lifeYr, hertzRatio: Math.pow(pc, 1 / 3) };
}
