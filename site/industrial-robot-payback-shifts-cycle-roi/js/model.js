export function annualNetSavings(shifts, wageHr, opCostYr = 12000, hrsPerShift = 2000) {
  return shifts * hrsPerShift * wageHr - opCostYr;
}
export function paybackYears(capex, shifts, wageHr, opCostYr = 12000) {
  const sav = annualNetSavings(shifts, wageHr, opCostYr);
  return sav > 0 ? capex / sav : Infinity;
}
