export function compute({ rpm = 3000, radiusCm = 10 } = {}) {
  const N = Math.max(100, Number.isFinite(Number(rpm)) ? Number(rpm) : 3000);
  const r = Math.max(1, Number.isFinite(Number(radiusCm)) ? Number(radiusCm) : 10);
  // Exact omega^2 * r / g = (2*pi*N/60)^2 * (r/100) / 9.80665 = 1.118e-5 * r * N^2
  const rcfG = Math.pow(2 * Math.PI * N / 60, 2) * (r / 100) / 9.80665;
  const gravityWaitSec = 14 * 3600; // 14-hr benchmark cell settling
  const spinSec = gravityWaitSec / rcfG;
  const tipSpeedMs = (2 * Math.PI * N / 60) * (r / 100);
  return { rcfG, spinSec, tipSpeedMs, spinMin: spinSec / 60 };
}
