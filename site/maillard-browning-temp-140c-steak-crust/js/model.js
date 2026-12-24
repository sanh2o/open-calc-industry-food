export function evapKJ(waterG) { return (Math.max(0, waterG) * 2260) / 1000; }
export function heatCrustKJ(crustG = 40, dT = 120) { return (Math.max(0, crustG) * 3.5 * Math.max(0, dT)) / 1000; }
