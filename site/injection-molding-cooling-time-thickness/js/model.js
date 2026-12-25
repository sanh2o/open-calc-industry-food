// Standard 1D Fourier slab cooling approximation:
// t = (s^2 / (pi^2 * alpha)) * ln( (4/pi) * (T_melt - T_mold)/(T_eject - T_mold) )
// alpha for typical PP/ABS ≈ 0.08–0.10 mm^2/s
export function coolingTimeSec(wallMm, alphaMm2S = 0.09, tMelt = 220, tMold = 40, tEject = 80) {
  const ratio = (4 / Math.PI) * ((tMelt - tMold) / Math.max(5, tEject - tMold));
  return ((wallMm * wallMm) / (Math.PI * Math.PI * alphaMm2S)) * Math.log(Math.max(1.01, ratio));
}
export function partsPerHour(coolSec, openCloseSec = 6) {
  return 3600 / (coolSec + openCloseSec);
}
