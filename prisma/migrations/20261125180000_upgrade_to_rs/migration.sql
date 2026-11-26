-- Nadogradnja PE kalendara na nivo RS-a (2026-11-25).
-- SAMO DODAJE: nove kolone (prazne ili sa podrazumevanom vrednošću), nove vrednosti kategorija
-- i tabelu za analitiku. Postojeće promocije i podešavanja se ne menjaju i ništa se ne briše.
-- Primena: npx prisma db execute --file <ovaj fajl> --schema prisma/schema.prisma (NE migrate deploy).

-- Podešavanja kalendara: logo, konfete, zatvoren kalendar, odbrojavanje, leaderboard
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "showLogo" BOOLEAN NOT NULL DEFAULT false;
-- PE je dosad uvek prikazivao logo — prekidač "Show logo" se uključuje da izgled ostane isti.
-- Pokreće se JEDNOM (pri nadogradnji); posle se logo pali/gasi u adminu.
UPDATE "CalendarSettings" SET "showLogo" = true WHERE "logoUrl" IS NOT NULL;
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "confetti" JSONB;
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "closed" JSONB;
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "countdownTargetIso" TEXT;
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "countdownLabel" TEXT;
ALTER TABLE "CalendarSettings" ADD COLUMN IF NOT EXISTS "leaderboard" JSONB;

-- Promocije: slot mašina, flip kartica, natpis na srećki, knockout faza
ALTER TABLE "SpecialPromotion" ADD COLUMN IF NOT EXISTS "slot" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "SpecialPromotion" ADD COLUMN IF NOT EXISTS "flipCard" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "SpecialPromotion" ADD COLUMN IF NOT EXISTS "scratchText" TEXT;
ALTER TABLE "SpecialPromotion" ADD COLUMN IF NOT EXISTS "knockoutPhase" TEXT;
ALTER TABLE "WeeklyPlan" ADD COLUMN IF NOT EXISTS "slot" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "WeeklyPlan" ADD COLUMN IF NOT EXISTS "flipCard" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "WeeklyPlan" ADD COLUMN IF NOT EXISTS "scratchText" TEXT;

-- Kategorije za fudbalsku temu (zlatna lopta i faze turnira)
ALTER TYPE "PromoCategory" ADD VALUE IF NOT EXISTS 'GOLD';
ALTER TYPE "PromoCategory" ADD VALUE IF NOT EXISTS 'QUARTER_FINAL';
ALTER TYPE "PromoCategory" ADD VALUE IF NOT EXISTS 'SEMI_FINAL';
ALTER TYPE "PromoCategory" ADD VALUE IF NOT EXISTS 'FINAL';

-- Analitika kalendara: događaji (prikaz, otvaranje dana, grebanje, klik na dugme)
CREATE TABLE IF NOT EXISTS "CalendarEvent" (
    "id" SERIAL NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "type" TEXT NOT NULL,
    "year" INTEGER,
    "month" INTEGER,
    "day" INTEGER,
    "promoType" TEXT,
    "title" TEXT,
    "device" TEXT,
    "embedded" BOOLEAN NOT NULL DEFAULT false,
    "visitor" TEXT,
    CONSTRAINT "CalendarEvent_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "CalendarEvent_createdAt_idx" ON "CalendarEvent"("createdAt");
CREATE INDEX IF NOT EXISTS "CalendarEvent_year_month_day_idx" ON "CalendarEvent"("year", "month", "day");
