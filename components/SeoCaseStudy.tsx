import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import gscShot from "@/assets/work/seo-search-console.png";
import richShot from "@/assets/work/seo-rich-results.png";
import ga4Shot from "@/assets/work/seo-ga4.png";

// Google Search Console, last 28 days vs previous 28 days (screenshot 2026-12-08).
// "Before" values are derived from the % change GSC shows: 108/(1+5.35)≈17, 6,270/(1+7.28)≈757, 39/(1+18.5)=2.
const SEO = {
  clicks: { after: 108, before: 17, change: "+535%" },
  impressions: { after: 6270, before: 757, change: "+728%", label: "6.27K" },
  topPage: { path: "/goat-milk-th/", clicks: 39, change: "+1,850%" },
};

function Bar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div className="grid grid-cols-[52px_1fr_56px] items-center gap-2 text-sm">
      <span className="font-pixel text-[9px] uppercase text-muted">{label}</span>
      <div className="h-5 border-[3px] border-ink bg-paper">
        <div className={`h-full ${color}`} style={{ width: `${Math.max((value / max) * 100, 3)}%` }} />
      </div>
      <span className="text-right tabular-nums">{value.toLocaleString("en-US")}</span>
    </div>
  );
}

/** Case study 03: SEO results for the brand website. */
export default function SeoCaseStudy() {
  const { t } = useLanguage();
  const c = t.seoCase;

  return (
    <div className="container-page">
      <div className="mb-6">
        <span className="inline-block border-[3px] border-ink bg-sun px-2 py-1.5 font-pixel text-[10px] uppercase sm:text-[11px]">
          ▶ {c.label}
        </span>
        <h2 className="px-title mt-4 text-2xl sm:text-3xl">{c.title}</h2>
        <p className="mt-2 font-pixel text-[11px] uppercase text-green">{c.subtitle}</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-10">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="box flex-1 p-4">
            <p className="font-pixel text-[11px] uppercase">
              <span className="text-green">!</span> {c.quest}
            </p>
            <p className="mt-2 text-lg leading-snug">{c.questBody}</p>
          </div>
          <div className="box flex-1 p-4">
            <p className="font-pixel text-[11px] uppercase">
              <span className="text-green">»</span> {c.strategy}
            </p>
            <p className="mt-2 text-lg leading-snug">{c.strategyBody}</p>
          </div>
        </div>

        <div className="box flex min-w-0 flex-col">
          <div className="win-bar">
            <span>seo_results.exe</span>
            <span aria-hidden><i /><i /></span>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-4">
            {/* scoreboard */}
            <div className="grid grid-cols-2 gap-3">
              <div className="border-4 border-ink bg-sky p-3 shadow-px-sm">
                <p className="font-pixel text-[9px] uppercase">{c.clicks}</p>
                <p className="mt-2 font-pixel text-xl sm:text-2xl">{SEO.clicks.after}</p>
                <p className="mt-1.5 inline-block border-2 border-ink bg-green px-1.5 font-pixel text-[9px] text-white">{SEO.clicks.change}</p>
              </div>
              <div className="border-4 border-ink bg-grape p-3 shadow-px-sm">
                <p className="font-pixel text-[9px] uppercase">{c.impressions}</p>
                <p className="mt-2 font-pixel text-xl sm:text-2xl">{SEO.impressions.label}</p>
                <p className="mt-1.5 inline-block border-2 border-ink bg-green px-1.5 font-pixel text-[9px] text-white">{SEO.impressions.change}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-4 border-ink bg-sun px-3 py-2.5 shadow-px-sm">
              <div>
                <p className="font-pixel text-[9px] uppercase">{c.topPage}</p>
                <p className="mt-1 font-medium">
                  {c.topPageName} <span className="text-sm text-muted">{SEO.topPage.path}</span>
                </p>
              </div>
              <p className="font-pixel text-sm">
                {SEO.topPage.clicks} <span className="text-[9px]">CLICKS</span>{" "}
                <span className="border-2 border-ink bg-green px-1.5 text-[9px] text-white">{SEO.topPage.change}</span>
              </p>
            </div>

            <div className="border-4 border-ink bg-pink px-3 py-2.5 shadow-px-sm">
              <p className="font-pixel text-[9px] uppercase">{c.visitors}</p>
              <p className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-pixel text-lg">396</span>
                <span className="text-sm">{c.users}</span>
                <span className="font-pixel text-lg">747</span>
                <span className="text-sm">{c.views}</span>
              </p>
              <p className="mt-1 text-xs">{c.visitorsNote}</p>
            </div>

            {/* before / after */}
            <div className="space-y-3 border-t-[3px] border-dotted border-ink/30 pt-3">
              <div className="space-y-1.5">
                <p className="font-pixel text-[9px] uppercase">{c.clicks}</p>
                <Bar label={c.before} value={SEO.clicks.before} max={SEO.clicks.after} color="bg-ink/30" />
                <Bar label={c.after} value={SEO.clicks.after} max={SEO.clicks.after} color="bg-sky" />
              </div>
              <div className="space-y-1.5">
                <p className="font-pixel text-[9px] uppercase">{c.impressions}</p>
                <Bar label={c.before} value={SEO.impressions.before} max={SEO.impressions.after} color="bg-ink/30" />
                <Bar label={c.after} value={SEO.impressions.after} max={SEO.impressions.after} color="bg-grape" />
              </div>
            </div>
            <div className="mt-auto text-xs leading-snug text-muted">
              <p>{c.period}</p>
              <p className="mt-0.5">≈ {c.approx}</p>
            </div>
          </div>
        </div>
      </div>

      {/* real screenshots */}
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
        {[
          { img: gscShot, file: "search_console.png", caption: c.screenshot },
          { img: ga4Shot, file: "google_analytics.png", caption: c.screenshot3 },
          { img: richShot, file: "rich_results_test.png", caption: c.screenshot2 },
        ].map(s => (
          <div key={s.file} className="box min-w-0">
            <div className="win-bar">
              <span>{s.file}</span>
              <span aria-hidden><i /><i /></span>
            </div>
            <a href={s.img.src} target="_blank" rel="noopener noreferrer" title={s.caption} className="block">
              <Image src={s.img} alt={s.caption} placeholder="blur" className="h-auto w-full" sizes="(min-width: 1024px) 600px, 100vw" />
            </a>
            <p className="border-t-4 border-ink bg-bg px-3 py-2 text-center text-xs text-muted">{s.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
