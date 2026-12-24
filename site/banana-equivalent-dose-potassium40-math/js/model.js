export function toBananas(doseUsv, bedUsv = 0.1) { return Math.max(0, doseUsv) / bedUsv; }
export function pctOfAnnual(doseUsv, annualUsv = 3000) { return (Math.max(0, doseUsv) / annualUsv) * 100; }
