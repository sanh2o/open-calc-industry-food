export function expandMm(lenM, dtC, alpha = 12e-6) {
  return lenM * dtC * alpha * 1000;
}
export function thermalStressMPa(dtC, alpha = 12e-6, eGpa = 200) {
  return eGpa * 1000 * alpha * dtC;
}
