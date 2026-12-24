export function eulerKN(lenM, kFactor = 1.0, diamMm = 40, eGpa = 200) {
  const d = diamMm / 1000;
  const I = (Math.PI * Math.pow(d, 4)) / 64;
  const kl = Math.max(0.2, kFactor * lenM);
  return (Math.PI * Math.PI * (eGpa * 1e9) * I) / (kl * kl * 1000);
}
