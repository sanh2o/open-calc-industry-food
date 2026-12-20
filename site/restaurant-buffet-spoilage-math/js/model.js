export function buffetWaste(d, guests, { floorKg = d.display_floor_kg } = {}) {
  const eatenKg = guests * d.kg_per_guest;
  const bufferKg = floorKg + d.z_sigma * Math.sqrt(guests);
  const cookedKg = eatenKg + bufferKg;
  const wastePct = (bufferKg / cookedKg) * 100;
  const wasteGPerGuest = (bufferKg * 1000) / guests;
  return { guests, eatenKg, bufferKg, cookedKg, wastePct, wasteGPerGuest };
}
