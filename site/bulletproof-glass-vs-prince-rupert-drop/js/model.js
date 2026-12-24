export function strengthMult(mpa, base = 40) { return Math.max(0, mpa) / base; }
export function explodeMicrosec(lengthMm, crackMs = 1600) { return (Math.max(1, lengthMm) * 1000) / Math.max(100, crackMs); }
