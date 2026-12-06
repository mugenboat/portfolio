import { useLanguage } from "./LanguageContext";
import { boostedPosts, calendarMonth, calendarPosts, snapshotDate } from "@/lib/creativeHub";

const pad = (n: number) => String(n).padStart(2, "0");

/** Pixel month calendar built from the Creative Hub content calendar. */
export default function HubCalendar() {
  const { t } = useLanguage();
  const { year, month } = calendarMonth;
  const days = new Date(year, month, 0).getDate();
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7; // Monday-first
  const iso = (d: number) => `${year}-${pad(month)}-${pad(d)}`;
  const postOn = new Map(calendarPosts.map(p => [p.date, p]));
  const adRunning = (date: string) => boostedPosts.some(b => b.start <= date && date <= b.end);

  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  return (
    <div className="box mx-auto max-w-4xl">
      <div className="win-bar">
        <span>content_calendar · {t.hub.month}</span>
        <span aria-hidden><i /><i /></span>
      </div>
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-7 gap-1 text-center font-pixel text-[9px] uppercase text-muted sm:gap-2 sm:text-[10px]">
          {t.hub.weekdays.map(w => (
            <div key={w} className="py-1">{w}</div>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-2">
          {cells.map((d, i) => {
            if (d === null) return <div key={`e${i}`} />;
            const date = iso(d);
            const post = postOn.get(date);
            const ad = adRunning(date);
            return (
              <div
                key={date}
                className={`relative flex aspect-square flex-col justify-between border-[3px] p-1 sm:p-1.5 ${
                  post ? "border-ink bg-sun shadow-px-sm" : "border-ink/20 bg-paper"
                }`}
              >
                <span className={`font-pixel text-[9px] sm:text-[11px] ${post ? "text-ink" : "text-muted"}`}>{d}</span>
                {post && (
                  <span className="flex flex-wrap gap-0.5">
                    <span title="Facebook" className="border-2 border-ink bg-[#1877f2] px-[3px] font-pixel text-[7px] leading-[12px] text-white sm:text-[8px]">f</span>
                    <span title="Instagram" className="border-2 border-ink bg-pink px-[3px] font-pixel text-[7px] leading-[12px] text-ink sm:text-[8px]">IG</span>
                  </span>
                )}
                {ad && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-green sm:h-2" />}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-4 w-4 border-[3px] border-ink bg-sun" /> {t.hub.legendPost}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-4 w-4 border-[3px] border-ink bg-paper [box-shadow:inset_0_-5px_0_#3fa66b]" /> {t.hub.legendAd}
          </span>
        </div>
        <p className="mt-4 border-t-[3px] border-dotted border-ink/30 pt-3 font-pixel text-[10px] uppercase text-green">{t.hub.summary}</p>
        <p className="mt-2 text-xs text-muted">
          <a href="#creative-hub" className="underline-offset-2 hover:text-green hover:underline">{t.hub.source} {snapshotDate}</a>
        </p>
      </div>
    </div>
  );
}
