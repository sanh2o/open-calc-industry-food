export function reqBars2D(j) {
  return Math.max(0, 2 * Math.round(j) - 3);
}
export function trussDof2D(j, m) {
  return Math.max(0, reqBars2D(j) - Math.round(m));
}
export function trussState(j, m) {
  const diff = Math.round(m) - reqBars2D(j);
  if (diff < 0) return `UNSTABLE (${-diff} DOF)`;
  if (diff === 0) return 'Determinate (exact)';
  return `Redundant (+${diff})`;
}
