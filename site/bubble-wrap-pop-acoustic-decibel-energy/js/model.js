export function stackDb(count, baseDb = 100) {
  return baseDb + 10 * Math.log10(Math.max(1, count));
}
export function loudnessMult(count) {
  return Math.pow(Math.max(1, count), Math.log10(2));
}
