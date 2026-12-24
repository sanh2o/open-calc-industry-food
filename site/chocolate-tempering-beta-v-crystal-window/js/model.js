export function temperState(tempC) {
  if (tempC < 28) return 'Forms I-IV survive (mushy)';
  if (tempC <= 32.5) return 'PERFECT: β-V seed window!';
  if (tempC < 34.5) return 'Borderline: losing β-V seeds';
  return 'Fully melted (untempered)';
}
export function intactForms(tempC, melts = [17, 21, 26, 28, 34, 36]) {
  return melts.filter(m => m > tempC).length;
}
