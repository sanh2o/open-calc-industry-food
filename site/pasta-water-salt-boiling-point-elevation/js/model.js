export function boilRiseC(saltGPerL, kb = 0.512, i = 2) {
  const m = Math.max(0, saltGPerL) / 58.44;
  return i * kb * m;
}
