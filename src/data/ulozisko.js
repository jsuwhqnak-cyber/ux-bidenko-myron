// Uloženie rozpracovaného postupu do prehliadača (simulácia "pokračovať neskôr").
const KLUC = 'sprievodca-pobyt-ulozene';

export function ulozPostup(odpovede) {
  try { localStorage.setItem(KLUC, JSON.stringify({ odpovede, krok: 2 })); } catch { /* súkromné okno */ }
}
export function nacitajPostup() {
  try { return JSON.parse(localStorage.getItem(KLUC)); } catch { return null; }
}
export function vymazPostup() {
  try { localStorage.removeItem(KLUC); } catch { /* nič */ }
}
