export function cmPerDay(mmPerHr) { return (Math.max(0, mmPerHr) * 24) / 10; }
export function hoursForCm(targetCm, mmPerHr) { return (targetCm * 10) / Math.max(1e-6, mmPerHr); }
