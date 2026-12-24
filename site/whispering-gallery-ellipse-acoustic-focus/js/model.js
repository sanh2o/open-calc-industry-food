export function ellipseFocus(a, b) {
  const aa = Math.max(a, b), bb = Math.min(a, b);
  const c = Math.sqrt(Math.max(0, aa * aa - bb * bb));
  return { c, sep: 2 * c, pathLen: 2 * aa, ecc: c / aa };
}
export function focusGainDb(a, b) {
  const { sep, pathLen } = ellipseFocus(a, b);
  return Math.max(0, 20 * Math.log10(Math.max(1, sep)) - 10 * Math.log10(Math.max(1, pathLen)));
}
