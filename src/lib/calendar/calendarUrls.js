// src/lib/calendarUrls.js
// Čisti URL/datum helperi za kalendarske rute — bez server-only zavisnosti (Prisma),
// pa se mogu koristiti i iz client i iz server komponenti.
import { TIME_ZONE } from "@/lib/market";

// Današnji datum po vremenskoj zoni tržišta (server radi u UTC-u) → { year, month (0-11), day }
export function marketToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t) => parseInt(parts.find((p) => p.type === t).value, 10);
  return { year: get("year"), month: get("month") - 1, day: get("day") };
}

export const MIN_YEAR = 2024;
export function maxYear() {
  return new Date().getFullYear() + 2;
}

// URL koristi mesece 1-12 (čitljivije), interno se svuda koristi 0-11 (JS Date konvencija)
export function monthToUrl(m) {
  return m + 1;
}
export function monthFromUrl(m) {
  return m - 1;
}
export function monthPath(year, month) {
  return `/${year}/${monthToUrl(month)}`;
}

export function isCurrentMonth(year, month, now = new Date()) {
  const t = marketToday(now);
  return year === t.year && month === t.month;
}

// Kanonski URL za dati mesec — tekući mesec uvek živi na "/", ostali na "/[year]/[month]"
export function monthHref(year, month, now = new Date()) {
  return isCurrentMonth(year, month, now) ? "/" : monthPath(year, month);
}

export function isValidYear(year) {
  return Number.isInteger(year) && year >= MIN_YEAR && year <= maxYear();
}
export function isValidMonth(month) {
  return Number.isInteger(month) && month >= 0 && month <= 11;
}
