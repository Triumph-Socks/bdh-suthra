import { useState } from "react";
import { Brain, BookOpen, Compass, Flower2, Infinity as InfinityIcon, Search, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CATEGORY_META, CATEGORY_ORDER } from "../data/buddhism";
import type { NodeCategory } from "../data/buddhism";
import type { SimNode } from "../lib/graphUtils";
import { withAlpha } from "../lib/graphUtils";

export const CATEGORY_ICONS: Record<NodeCategory, LucideIcon> = {
  sutta: BookOpen,
  concept: InfinityIcon,
  practice: Compass,
  meditation: Flower2,
  state: Brain,
};

interface Props {
  enabled: Record<NodeCategory, boolean>;
  counts: Record<NodeCategory, number>;
  onToggle: (c: NodeCategory) => void;
  query: string;
  onQuery: (q: string) => void;
  results: SimNode[];
  onPick: (id: string) => void;
}

export default function TopBar({ enabled, counts, onToggle, query, onQuery, results, onPick }: Props) {
  const [focused, setFocused] = useState(false);
  const showResults = focused && query.trim().length > 0;

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-4 sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0a111f]/85 px-5 py-4 shadow-[0_18px_60px_rgba(0,0,0,0.5)] backdrop-blur-md lg:flex-row lg:items-center lg:gap-6">
          {/* identity */}
          <div className="min-w-0 shrink-0">
            <h1 className="font-display whitespace-nowrap text-[22px] font-semibold leading-none text-slate-50">
              The Paradox <span className="font-display italic text-amber-300">&amp;</span> Neural Graph
            </h1>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
              of Buddhist Philosophy · <span className="text-amber-200/70 normal-case tracking-[0.12em] font-medium italic">paṭiccasamuppāda</span>
            </p>
          </div>

          <div className="hidden h-9 w-px shrink-0 bg-white/10 lg:block" />

          {/* category filters */}
          <div className="flex flex-1 flex-wrap items-center gap-1.5">
            {CATEGORY_ORDER.map((c) => {
              const m = CATEGORY_META[c];
              const Icon = CATEGORY_ICONS[c];
              const on = enabled[c];
              return (
                <button
                  key={c}
                  onClick={() => onToggle(c)}
                  title={`Toggle ${m.plural}`}
                  aria-pressed={on}
                  className={`group flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                    on ? "text-slate-100" : "border-white/8 text-slate-500 hover:text-slate-300"
                  }`}
                  style={on ? { borderColor: withAlpha(m.color, 0.5), background: m.soft } : undefined}
                >
                  <Icon size={13} style={{ color: on ? m.color : undefined }} className={on ? "" : "opacity-50"} />
                  <span className="whitespace-nowrap">{m.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-px text-[9.5px] tabular-nums ${on ? "" : "bg-white/5 text-slate-500"}`}
                    style={on ? { background: withAlpha(m.color, 0.18), color: m.color } : undefined}
                  >
                    {counts[c]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* search */}
          <div className="relative w-full shrink-0 lg:w-[260px]">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 140)}
              placeholder="Search a concept, sutta, state…"
              className="w-full rounded-lg border border-white/10 bg-white/[0.04] py-2.5 pl-9 pr-8 text-[12.5px] text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-amber-300/40 focus:bg-white/[0.07]"
            />
            {query && (
              <button
                onClick={() => onQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-slate-200"
              >
                <X size={13} />
              </button>
            )}

            {showResults && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] overflow-hidden rounded-xl border border-white/10 bg-[#0c1424]/97 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                {results.length === 0 ? (
                  <p className="px-4 py-3.5 text-[12px] text-slate-500">
                    No node answers to “{query}”. All is emptiness — try another name.
                  </p>
                ) : (
                  results.map((n) => {
                    const m = CATEGORY_META[n.category];
                    return (
                      <button
                        key={n.id}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          onPick(n.id);
                          onQuery("");
                        }}
                        className="flex w-full items-center gap-2.5 border-b border-white/5 px-3.5 py-2.5 text-left transition last:border-0 hover:bg-white/[0.06]"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ background: m.color, boxShadow: `0 0 8px ${m.color}` }}
                        />
                        <span className="min-w-0">
                          <span className="block truncate text-[12.5px] font-medium text-slate-100">{n.label}</span>
                          <span className="block truncate text-[10.5px] italic text-slate-500">{n.pali}</span>
                        </span>
                        <span className="ml-auto shrink-0 text-[9px] font-semibold uppercase tracking-wider" style={{ color: m.color }}>
                          {m.label.split(" · ")[0]}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
