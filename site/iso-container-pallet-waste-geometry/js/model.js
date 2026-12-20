export function palletFill(d, p, { freightUsd = 3500 } = {}) {
  const boxArea = d.iso_l_m * d.iso_w_m;
  const usedArea = p.l * p.w * p.fit;
  const fillPct = (usedArea / boxArea) * 100;
  const wastePct = 100 - fillPct;
  const wastedUsd = freightUsd * (wastePct / 100);
  return { ...p, boxArea, usedArea, fillPct, wastePct, wastedUsd };
}
