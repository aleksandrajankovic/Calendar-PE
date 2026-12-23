// src/lib/market.js
// Sve što je specifično za PE market (Peru): jezik, domen, vremenska zona i javni tekstovi.
// Ostatak koda je isti kao u RS kalendaru — pri sinhronizaciji sa RS-om ovaj fajl se ne dira,
// samo se ponovo primene importi iz njega (grep "@/lib/market").

// Ključ jezika u bazi: translations.es, seoMeta.es, calendarTitle.es (postojeći PE podaci)
export const LANG = "es";
// Naslov po mesecu u monthBackgrounds (PE čuva kao titleEs)
export const MONTH_TITLE_KEY = "titleEs";

export const BASE_URL = "https://calendario.meridianbet.pe";
// Kuda vodi klik na logo
export const MAIN_SITE_URL = "https://meridianbet.pe";
// Logo na vrhu: true = centriran preko pozadine (stari PE izgled), false = crvena traka kao u RS-u
export const LOGO_CENTERED = true;
// Dugme na poruci "kalendar zatvoren" (podrazumevano — menja se u adminu, Calendar status)
export const ALL_PROMOS_URL = "https://meridianbet.pe";
// "Juega con responsabilidad" — link (prazno = samo tekst, bez linka)
export const RESPONSIBLE_GAMING_URL = "";

export const HTML_LANG = "es-PE";
export const OG_LOCALE = "es_PE";
export const DATE_LOCALE = "es-PE";
// "Hoy", zaključavanje budućih dana i analitika računaju se po ovoj zoni (Peru, UTC−5)
export const TIME_ZONE = "America/Lima";

export const OG_IMAGE = "https://cloud.merbet.com/Preview-image/calendar-universal.png";
export const SITE_NAME = "Calendario Promocional";
export const SITE_TITLE = "Calendario Promocional | Meridianbet Perú";
export const SITE_SHORT_NAME = "MB Calendario";
export const SITE_DESCRIPTION =
  "Descubre las promociones diarias de Meridianbet Perú y aprovecha recompensas exclusivas con el Calendario Promocional.";

export const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];
// Kratki dani (nedelja prva — kao Date.getDay())
export const WEEKDAYS_SHORT = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];

// Podrazumevani naslov kalendara dok se ne podesi u adminu
export const DEFAULT_CALENDAR_TITLE = "CALENDARIO PROMOCIONAL";

export const monthMetaTitle = (monthName, year) => `Calendario Promocional ${monthName} ${year} | Meridianbet Perú`;
export const monthMetaDescription = (monthName, year) =>
  `Descubre las promociones diarias de ${monthName} ${year}. Aprovecha recompensas exclusivas con el Calendario Promocional de Meridianbet Perú.`;
export const promoMetaTitle = (title) => `${title} | Calendario Promocional Meridianbet`;
export const promoMetaDescription = (title) =>
  `Descubre la promoción del día "${title}" en el Calendario Promocional de Meridianbet Perú.`;

// Datum za prikaz: "25 de noviembre"
export const dayMonthLabel = (day, month) => `${day} de ${(MONTH_NAMES[month] || "").toLowerCase()}`;

// Oznake kategorija na danima kalendara (stari PE je imao "Sport/Casino/Missions" na engleskom)
export const CATEGORY_LABELS = {
  SPORT: "Deportes",
  CASINO: "Casino",
  MISSIONS: "Misiones",
  ALL: "Todas",
  GOLD: "Balón de Oro",
  QUARTER_FINAL: "Cuartos de final",
  SEMI_FINAL: "Semifinal",
  FINAL: "Final",
};

// Teme koje se u adminu vide, ali su sive i ne mogu da se izaberu (još nisu spremne za ovo tržište)
export const DISABLED_THEMES = []; // "newyear" uključen 2026-12-23

// Grebalica — prekrivka kartice pre grebanja (stari PE: ljubičasta kartica)
export const SCRATCH_COVER = "/img/scratchCard.png";

export const T = {
  // opšte
  day: "Día",
  close: "Cerrar",
  promoDetails: "Detalles de la promoción",
  noPromo: "No hay promociones para este día.",
  noImage: "Sin imagen",
  register: "Regístrate",
  exclusivePromo: "Promoción exclusiva",
  prevMonth: "Mes anterior",
  nextMonth: "Mes siguiente",

  // zatvoren kalendar / odbrojavanje
  campaignEnded: "La campaña ha terminado",
  seeAllPromos: "Ver todas las promociones",
  countdownLabel: "El calendario se abre en",
  countdownDay: "día",
  countdownDays: "días",
  countdownHours: "horas",
  countdownMinutes: "min",
  countdownSeconds: "seg",

  // grebalica / flip / slot
  scratchReady: "¿LISTO PARA LA SORPRESA?",
  scratchHint: "Raspa y descubre la promoción especial de hoy",
  flipHint: "Toca para ver los detalles",
  revealPromo: "DESCUBRE LA PROMOCIÓN",

  // novogodišnja tema
  nyScratchMe: "¡RÁSPAME!",
  nyResolutionKicker: "MI PROPÓSITO DE AÑO NUEVO",
  nySurpriseKicker: "SORPRESA DEL DÍA",
  nyScratchTask: "RASPA Y DESCUBRE EL RETO",
  nyScratchPromo: "RASPA Y DESCUBRE LA PROMOCIÓN",
  nyResolutionTitle: "Propósito del día",
  nySurpriseTitle: "Sorpresa del día",
  nySwipeHint: "Desliza el dedo sobre la tarjeta dorada",
  responsibleGaming: "Juega con responsabilidad",
  nyToday: "HOY",
  nyOpenGift: "ABRIR REGALO",
  nyOpenMissed: "ABRIR REGALO PERDIDO",
  nySeeAgain: "VER DE NUEVO",
  nyStateMissed: "PERDIDO",
  nyStateOpened: "ABIERTO",
  nyStateLocked: "PRONTO",
  nyStateEmpty: "SIN REGALO",
  nyStatePreview: "PRONTO · ADMIN",
  nyNoGiftsYet: "Los regalos llegan pronto.",
  nyNoGiftToday: "Hoy no hay regalo",
  nyNoGiftDay: "Este día no hay regalo",
  nyGiftOpened: "El regalo está abierto",
  nyGiftWaiting: "¡Tu regalo te espera!",
  nyOpensOn: (day, month) => `Este regalo se abre el ${day}/${month}.`,
  nyOpensOnCta: (day, month) => `SE ABRE EL ${day}/${month}`,
  nyPatience: "Un poco de paciencia…",
  nyPreviewAdmin: "VISTA PREVIA (ADMIN)",
  nySeeOtherDays: "Mira los demás días en la barra de abajo.",
  nySeeYourPromo: "Vuelve a ver tu promoción.",
  nyOpenAndScratch: "Ábrelo y raspa la tarjeta dorada.",
  nyYourGifts: "TUS REGALOS",
  nyPrevDays: "Días anteriores",
  nyNextDays: "Días siguientes",

  // admin (vidljivo samo adminu na stranici kalendara) — na engleskom, kao ceo admin panel
  calendarClosedAdmin: "⚠ Calendar closed — visitors only see the message.",
  monthInactive: "⚠ Month deactivated — not visible to users.",
  edit: "Edit",
};
