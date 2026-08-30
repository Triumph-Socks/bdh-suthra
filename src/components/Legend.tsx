import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CATEGORY_META, CATEGORY_ORDER, EDGE_META } from "../data/buddhism";
import type { EdgeType } from "../data/buddhism";

const EDGE_ORDER: EdgeType[] = ["resolves", "conditioned", "cultivates", "expounded"];

function Sample({ type }: { type: EdgeType }) {
  const c = EDGE_META[type].color;
  return (
    <svg width="40" height="8" viewBox="0 0 40 8" className="shrink-0">
      <line
        x1="1" y1="4" x2={EDGE_META[type].arrow ? 30 : 39} y2="4"
        stroke={c}
        strokeWidth={type === "expounded" ? 1.2 : 2}
        strokeDasharray={type === "conditioned" ? "5 4" : type === "cultivates" ? "1.5 4" : undefined}
        strokeLinecap="round"
        opacity={type === "expounded" ? 0.7 : 1}
      />
      {EDGE_META[type].arrow && <path d="M30 1 L39 4 L30 7 Z" fill={c} />}
      {EDGE_META[type].particles && <circle cx="15" cy="4" r="2.2" fill={c} />}
    </svg>
  );
}

export default function Legend() {
  const [open, setOpen] = useState(true);

  return (
    <div className="pointer-events-auto absolute bottom-5 left-5 z-20 w-[218px] max-w-[calc(100vw-120px)]">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a111f]/85 shadow-[0_10px_40px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between px-4 py-2.5 text-left"
          aria-expanded={open}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-300">Legend of the Web</span>
          <ChevronDown size={14} className={`text-slate-500 transition-transform duration-300 ${open ? "" : "-rotate-90"}`} />
        </button>

        <div
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/8 px-4 pb-3.5 pt-3">
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Node families</p>
              <ul className="space-y-1.5">
                {CATEGORY_ORDER.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-[11px] text-slate-300">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: CATEGORY_META[c].color, boxShadow: `0 0 7px ${CATEGORY_META[c].color}` }}
                    />
                    {CATEGORY_META[c].label}
                  </li>
                ))}
              </ul>

              <p className="mb-2 mt-3.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">Threads</p>
              <ul className="space-y-1.5">
                {EDGE_ORDER.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[11px] text-slate-300">
                    <Sample type={t} />
                    {EDGE_META[t].label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
