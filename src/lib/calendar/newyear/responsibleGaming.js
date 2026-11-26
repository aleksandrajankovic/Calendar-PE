// Oznaka "18+ · Juega con responsabilidad" (novogodišnja tema): u podnožju kalendara i pop-upa.
// Link se podešava u market.js (RESPONSIBLE_GAMING_URL) — dok je prazan, prikazuje se samo oznaka bez linka.
import { RESPONSIBLE_GAMING_URL, T } from "@/lib/market";

export function responsibleGamingHtml() {
  const text = RESPONSIBLE_GAMING_URL
    ? `<a href="${RESPONSIBLE_GAMING_URL}" target="_blank" rel="noopener noreferrer">${T.responsibleGaming}</a>`
    : T.responsibleGaming;
  return `<div class="ny-rg"><span class="ny-rg__badge" aria-label="+18">18+</span>${text}</div>`;
}
