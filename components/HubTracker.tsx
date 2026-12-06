import { useLanguage } from "./LanguageContext";
import { audience, boostedPosts, snapshotDate, totals } from "@/lib/creativeHub";

const num = (n: number) => n.toLocaleString("en-US");
const baht = (n: number) => `฿${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(2)}%` : "–");
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))}/${Number(iso.slice(5, 7))}`;

/** Scoreboard + table + audience bars built from Creative Hub ad metrics. */
export default function HubTracker() {
  const { t } = useLanguage();
  const tiles = [
    { label: t.hub.spend, value: baht(totals.spend), color: "bg-sun" },
    { label: t.hub.impressions, value: num(totals.impressions), color: "bg-sky" },
    { label: t.hub.clicks, value: num(totals.clicks), color: "bg-pink" },
    { label: t.hub.engagements, value: num(totals.engagements), color: "bg-grape" },
    { label: t.hub.ctr, value: pct(totals.clicks, totals.impressions), color: "bg-green text-white" },
  ];
  const maxAge = Math.max(...audience.map(a => a.female + a.male + a.other));

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* scoreboard */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((tile, i) => (
          <div key={tile.label} className={`border-4 border-ink p-3 shadow-px-sm ${tile.color} ${i === tiles.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
            <p className="font-pixel text-[9px] uppercase opacity-80">{tile.label}</p>
            <p className="mt-2 font-pixel text-base sm:text-lg">{tile.value}</p>
          </div>
        ))}
      </div>

      {/* per-post table */}
      <div className="box">
        <div className="win-bar">
          <span>performance_tracker · {t.hub.tableTitle}</span>
          <span aria-hidden><i /><i /></span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-bg font-pixel text-[9px] uppercase">
              <tr>
                {[t.hub.post, t.hub.dates, t.hub.objective, t.hub.spend, t.hub.impressions, t.hub.clicks, "CTR", t.hub.engagements].map((h, i) => (
                  <th key={h} className={`border-b-4 border-ink px-3 py-2.5 ${i >= 3 ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {boostedPosts.map(p => (
                <tr key={p.post + p.start} className="border-b-2 border-dotted border-ink/20 last:border-0">
                  <td className="min-w-[210px] max-w-[260px] px-3 py-2.5 font-medium">{p.post}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-muted">{shortDate(p.start)}–{shortDate(p.end)}</td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    <span className={`border-2 border-ink px-1.5 py-0.5 font-pixel text-[8px] uppercase ${p.objective === "traffic" ? "bg-sky" : "bg-pink"}`}>
                      {t.hub.objectives[p.objective]}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{baht(p.spend)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{num(p.impressions)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{num(p.clicks)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{pct(p.clicks, p.impressions)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{num(p.engagements)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* audience */}
      <div className="box p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-pixel text-[11px] uppercase">{t.hub.audienceTitle}</h4>
          <div className="flex gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-pink" />{t.hub.female}</span>
            <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-sky" />{t.hub.male}</span>
          </div>
        </div>
        <div className="mt-4 space-y-2.5">
          {audience.map(a => {
            const total = a.female + a.male + a.other;
            return (
              <div key={a.age} className="grid grid-cols-[52px_1fr_64px] items-center gap-3 text-sm">
                <span className="font-pixel text-[9px]">{a.age}</span>
                <div className="flex h-5 border-[3px] border-ink bg-paper" style={{ width: `${(total / maxAge) * 100}%` }}>
                  <span className="h-full bg-pink" style={{ width: `${(a.female / total) * 100}%` }} />
                  <span className="h-full bg-sky" style={{ width: `${((a.male + a.other) / total) * 100}%` }} />
                </div>
                <span className="text-right tabular-nums text-muted">{num(total)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-center text-xs text-muted">
        <a href="#creative-hub" className="underline-offset-2 hover:text-green hover:underline">{t.hub.source} {snapshotDate}</a>
      </p>
    </div>
  );
}
