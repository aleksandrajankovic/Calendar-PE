// src/components/MonthPagination.js
import { monthHref } from "@/lib/calendar/calendarUrls";
import { MONTH_NAMES, T } from "@/lib/market";

export default function MonthPagination({
  year,
  month,
  prevMonth,
  nextMonth,
  className = "",
  labelClassName = "",
}) {
  // nazivi meseci iz market.js — browseri na telefonu često nemaju sve lokale
  const monthLabel = MONTH_NAMES[month] || "";

  return (
    <div className={`inline-flex items-center gap-4 rounded-full bg-black/40 px-4 py-2 text-white ${className}`}>
      {prevMonth ? (
        <a
          href={monthHref(prevMonth.y, prevMonth.m)}
          className="p-1 hover:opacity-80"
          aria-label={T.prevMonth}
        >
          ‹
        </a>
      ) : (
        <span className="p-1 opacity-20 cursor-default" aria-hidden="true">‹</span>
      )}

      <span className={`min-w-[140px] text-center font-semibold ${labelClassName}`}>
        {monthLabel} <span className="ml-1 opacity-80">{year}</span>
      </span>

      {nextMonth ? (
        <a
          href={monthHref(nextMonth.y, nextMonth.m)}
          className="p-1 hover:opacity-80"
          aria-label={T.nextMonth}
        >
          ›
        </a>
      ) : (
        <span className="p-1 opacity-20 cursor-default" aria-hidden="true">›</span>
      )}
    </div>
  );
}
