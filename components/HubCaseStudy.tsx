import { useLanguage } from "./LanguageContext";

// little platform colour strips for the illustrated board
const FB = "bg-[#1877f2]";
const IG = "bg-pink";
const TT = "bg-ink";
const board: string[][] = [[IG, FB, TT, IG], [FB, IG, TT], [TT, FB], [FB, IG, IG], [IG, FB, FB, TT, IG]];
const featureColors = ["bg-sun", "bg-sky", "bg-pink", "bg-grape", "bg-sun", "bg-pink", "bg-sky", "bg-grape"];
const stack = ["Next.js", "Supabase", "Tailwind CSS", "Gemini AI", "Meta / TikTok Ads CSV"];

/** Case study 02: Creative Hub, the content workflow app. */
export default function HubCaseStudy({ onSeeData }: { onSeeData: () => void }) {
  const { t } = useLanguage();
  const c = t.hubCase;

  return (
    <div className="container-page">
      <div className="mb-6">
        <span className="inline-block border-[3px] border-ink bg-sky px-2 py-1.5 font-pixel text-[10px] uppercase sm:text-[11px]">
          ▶ {c.label}
        </span>
        <h2 className="px-title mt-4 text-2xl sm:text-3xl">{c.title}</h2>
        <p className="mt-2 font-pixel text-[11px] uppercase text-green">{c.subtitle}</p>
      </div>
      <div className="grid items-start gap-6 lg:gap-10 lg:grid-cols-2 lg:items-stretch">
        {/* illustrated app window (not a screenshot) */}
        <div className="box flex min-w-0 flex-col lg:order-2">
          <div className="win-bar">
            <span>creative_hub.exe</span>
            <span aria-hidden><i /><i /></span>
          </div>
          <div className="flex flex-1 flex-col overflow-x-auto p-3">
            <div className="grid min-h-[120px] min-w-[440px] flex-1 grid-cols-5 gap-2" aria-hidden>
              {c.columns.map((col, i) => (
                <div key={col} className="border-[3px] border-ink/25 bg-bg p-1.5">
                  <p className="mb-1.5 truncate font-pixel text-[8px] uppercase">{col}</p>
                  <div className="space-y-1.5">
                    {board[i].map((strip, j) => (
                      <div key={j} className="border-2 border-ink bg-paper">
                        <div className={`h-1.5 ${strip}`} />
                        <div className="space-y-1 p-1">
                          <div className="h-1 w-4/5 bg-ink/60" />
                          <div className="h-1 w-3/5 bg-ink/25" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {c.loot.map(l => (
                <div key={l.label} className="border-[3px] border-ink bg-sun px-2 py-2 text-center">
                  <p className="font-pixel text-base sm:text-lg">{l.value}</p>
                  <p className="mt-1 text-xs leading-tight">{l.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-center font-pixel text-[9px] uppercase text-muted">{c.lootTitle}</p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5 lg:order-1">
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
      </div>

      {/* skill tree */}
      <h3 className="mt-10 inline-block border-[3px] border-ink bg-paper px-2 py-1.5 font-pixel text-[11px] uppercase sm:text-xs">{c.featuresTitle}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.features.map((f, i) => (
          <div key={f.title} className="box p-4">
            <div className="flex items-center gap-2">
              <span className={`border-[3px] border-ink px-1.5 font-pixel text-[10px] ${featureColors[i]}`}>{String(i + 1).padStart(2, "0")}</span>
              <h4 className="font-pixel text-[11px] uppercase leading-relaxed">{f.title}</h4>
            </div>
            <p className="mt-2.5 text-sm leading-snug text-muted">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-center gap-5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-pixel text-[10px] uppercase text-muted">{c.builtWith}:</span>
          {stack.map(s => (
            <span key={s} className="chip text-sm">{s}</span>
          ))}
        </div>
        <button type="button" onClick={onSeeData} className="btn-px alt">
          {c.seeData} ▶
        </button>
      </div>
    </div>
  );
}
