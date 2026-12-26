export const PROC_CO2_PER_CLINKER = 0.52; // t CO2 / t clinker (calcination chemistry)
export const FUEL_CO2_PER_CLINKER = 0.33; // t CO2 / t clinker (thermal kiln heat)
export function cementCo2KgPerT(clinkerFrac, fuelCleanPct = 0) {
  const f = Math.min(1, Math.max(0, clinkerFrac));
  const fuel = FUEL_CO2_PER_CLINKER * (1 - Math.min(100, Math.max(0, fuelCleanPct)) / 100);
  return f * (PROC_CO2_PER_CLINKER + fuel) * 1000;
}
export function processSharePct(fuelCleanPct = 0) {
  const fuel = FUEL_CO2_PER_CLINKER * (1 - fuelCleanPct / 100);
  return (PROC_CO2_PER_CLINKER / (PROC_CO2_PER_CLINKER + fuel)) * 100;
}
