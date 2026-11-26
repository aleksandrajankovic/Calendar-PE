// src/app/page.js
import CalendarPageView from "@/components/calendar/CalendarPageView";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import { redirect } from "next/navigation";
import {
  buildCalendarMetadata,
  loadCalendarPageData,
  monthHref,
  isValidYear,
  isValidMonth,
  marketToday,
} from "@/lib/calendar/calendarPage";
import { LANG } from "@/lib/market";

export async function generateMetadata() {
  const { year, month } = marketToday();
  return buildCalendarMetadata(year, month);
}

function getParam(sp, key) {
  if (!sp) return undefined;
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export default async function Home({ searchParams }) {
  const sp = await searchParams;

  const yRaw = getParam(sp, "y");
  const mRaw = getParam(sp, "m");
  if (yRaw !== undefined || mRaw !== undefined) {
    const y = Number.parseInt(yRaw, 10);
    const m = Number.parseInt(mRaw, 10);
    if (isValidYear(y) && isValidMonth(m)) {
      redirect(monthHref(y, m));
    }
  }

  const cookieStore = await cookies();
  const adminCookie = cookieStore.get("admin_auth");
  const isAdmin = !!adminCookie?.value && !!(await verifyToken(adminCookie.value));

  const now = new Date();
  // tekući mesec po vremenu tržišta (server je u UTC-u)
  const { year, month } = marketToday(now);
  const lang = LANG;

  const data = await loadCalendarPageData({ year, month, isAdmin, lang });

  return (
    <CalendarPageView
      year={year}
      month={month}
      isAdmin={isAdmin}
      lang={lang}
      today={now}
      {...data}
    />
  );
}

