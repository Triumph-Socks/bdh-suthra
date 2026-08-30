import { useMemo } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Crosshair,
  Focus,
  Infinity as InfinityIcon,
  Flower2,
  Network,
  Quote,
  X,
} from "lucide-react";
import { CATEGORY_META, EDGE_META } from "../data/buddhism";
import type { EdgeType, BuddhaNode } from "../data/buddhism";
import type { SimLink, SimNode } from "../lib/graphUtils";
import { withAlpha } from "../lib/graphUtils";

interface Props {
  node: SimNode | null;
  links: SimLink[];
  nodesById: Map<string, SimNode>;
  paradoxNodes: BuddhaNode[];
  isolate: boolean;
  introOpen: boolean;
  onToggleIsolate: () => void;
  onNavigate: (id: string) => void;
  onCenter: () => void;
  onClose: () => void;
  onDismissIntro: () => void;
}

const EDGE_ORDER: EdgeType[] = ["resolves", "conditioned", "cultivates", "expounded"];

function EdgeSample({ type }: { type: EdgeType }) {
  const c = EDGE_META[type].color;
  return (
    <svg width="46" height="10" viewBox="0 0 46 10" className="shrink-0">
      <line
        x1="2" y1="5" x2={EDGE_META[type].arrow ? 36 : 44} y2="5"
        stroke={c}
        strokeWidth={type === "expounded" ? 1.2 : 2}
        strokeDasharray={type === "conditioned" ? "6 5" : type === "cultivates" ? "1.5 5" : undefined}
        strokeLinecap="round"
        opacity={type === "expounded" ? 0.7 : 1}
      />
      {EDGE_META[type].arrow && <path d="M36 1.5 L44 5 L36 8.5 Z" fill={c} />}
      {EDGE_META[type].particles && <circle cx="18" cy="5" r="2.4" fill={c} opacity="0.9" />}
    </svg>
  );
}

export default function DetailSidebar({
  node,
  links,
  nodesById,
  paradoxNodes,
  isolate,
  introOpen,
  onToggleIsolate,
  onNavigate,
  onCenter,
  onClose,
  onDismissIntro,
}: Props) {
  const open = node != null || introOpen;
  const meta = node ? CATEGORY_META[node.category] : null;

  const connections = useMemo(() => {
    if (!node) return [];
    return links
      .filter((l) => l.source === node.id || l.target === node.id)
      .map((l) => {
        const outgoing = l.source === node.id;
        const otherId = outgoing ? l.target : l.source;
        const other = nodesById.get(otherId);
        return { link: l, outgoing, other };
      })
      .filter((c) => c.other != null)
      .sort((a, b) => EDGE_ORDER.indexOf(a.link.type) - EDGE_ORDER.indexOf(b.link.type));
  }, [node, links, nodesById]);

  const grouped = useMemo(() => {
    const g = new Map<EdgeType, typeof connections>();
    for (const c of connections) {
      const arr = g.get(c.link.type) ?? [];
      arr.push(c);
      g.set(c.link.type, arr);
    }
    return g;
  }, [connections]);

  return (
    <aside
      className={`fixed inset-y-0 right-0 z-30 flex w-full max-w-[400px] flex-col border-l border-white/10 bg-[#0a111f]/[0.94] shadow-[-24px_0_70px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
      aria-hidden={!open}
    >
      {node && meta && (
        <>
          {/* accent hairline */}
          <div className="h-[3px] w-full shrink-0" style={{ background: `linear-gradient(90deg, transparent, ${meta.color}, transparent)` }} />

          <div className="flex items-center justify-between px-6 pt-5">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ borderColor: withAlpha(meta.color, 0.4), color: meta.color, background: meta.soft }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color, boxShadow: `0 0 8px ${meta.color}` }} />
              {meta.label}
            </span>
            <button
              onClick={onClose}
              aria-label="Close panel"
              className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div key={node.id} className="panel-scroll fade-up flex-1 overflow-y-auto px-6 pb-8 pt-4">
            <h2 className="font-display text-[30px] font-semibold leading-[1.08] text-slate-50">{node.label}</h2>
            <p className="font-display mt-1.5 text-[15px] italic text-slate-400">{node.pali}</p>

            {node.quote && (
              <figure
                className="mt-5 rounded-r-lg border-l-2 py-3 pl-4 pr-3"
                style={{ borderColor: meta.color, background: meta.soft }}
              >
                <Quote size={13} style={{ color: meta.color }} className="mb-1.5" />
                <blockquote className="font-display text-[15px] italic leading-relaxed text-slate-200">{node.quote}</blockquote>
              </figure>
            )}

            <p className="mt-5 text-[13.5px] leading-relaxed text-slate-300">{node.summary}</p>

            {node.paradox && (
              <section className="mt-6 rounded-xl border border-rose-300/15 bg-rose-400/[0.06] p-4">
                <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-rose-300">
                  <InfinityIcon size={14} /> The Paradox · Core Insight
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-200">{node.paradox}</p>
              </section>
            )}

            {node.practice && (
              <section className="mt-4 rounded-xl border border-sky-300/15 bg-sky-400/[0.06] p-4">
                <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">
                  <Flower2 size={14} /> Practice & Application
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-200">{node.practice}</p>
              </section>
            )}

            {/* connections */}
            <section className="mt-7">
              <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                <Network size={14} /> Woven Connections
                <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-[10px] tracking-normal text-slate-400">
                  {connections.length}
                </span>
              </h3>

              <div className="mt-3 space-y-5">
                {EDGE_ORDER.filter((t) => grouped.has(t)).map((t) => (
                  <div key={t}>
                    <p className="mb-2 flex items-center gap-2.5">
                      <EdgeSample type={t} />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: EDGE_META[t].color }}>
                        {EDGE_META[t].label}
                      </span>
                    </p>
                    <ul className="space-y-1.5">
                      {grouped.get(t)!.map(({ link, outgoing, other }) => {
                        const om = CATEGORY_META[other!.category];
                        return (
                          <li key={`${link.source}-${link.target}`}>
                            <button
                              onClick={() => onNavigate(other!.id)}
                              className="group w-full rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2.5 text-left transition hover:border-white/15 hover:bg-white/[0.07]"
                            >
                              <span className="flex items-center gap-2">
                                {outgoing ? (
                                  <ArrowUpRight size={13} className="shrink-0 text-slate-500 transition group-hover:text-slate-200" />
                                ) : (
                                  <ArrowDownLeft size={13} className="shrink-0 text-slate-500 transition group-hover:text-slate-200" />
                                )}
                                <span className="text-[13px] font-medium text-slate-200">{other!.label}</span>
                                <span
                                  className="ml-auto shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider"
                                  style={{ color: om.color, background: om.soft }}
                                >
                                  {om.label.split(" · ")[0]}
                                </span>
                              </span>
                              <span className="mt-1 block pl-[21px] text-[11.5px] leading-snug text-slate-400">
                                <em className="not-italic" style={{ color: EDGE_META[t].color }}>
                                  {outgoing ? EDGE_META[t].verb : EDGE_META[t].inverse}
                                </em>
                                {link.note ? ` — ${link.note}` : ""}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* actions */}
            <div className="mt-8 flex items-center gap-2.5">
              <button
                onClick={onToggleIsolate}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-[12px] font-semibold transition active:scale-[0.97] ${
                  isolate
                    ? "border-amber-300/50 bg-amber-400/15 text-amber-200"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09]"
                }`}
              >
                <Focus size={14} />
                {isolate ? "Release constellation" : "Isolate constellation"}
              </button>
              <button
                onClick={onCenter}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[12px] font-semibold text-slate-300 transition hover:bg-white/[0.09] active:scale-[0.97]"
              >
                <Crosshair size={14} /> Center
              </button>
            </div>
            <p className="mt-2.5 text-center text-[10.5px] text-slate-500">
              Isolating shows only this node and the threads that touch it.
            </p>
          </div>
        </>
      )}

      {/* ------------- intro state ------------- */}
      {!node && (
        <div className="flex items-center justify-between px-6 pb-1 pt-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-slate-500">A field guide</span>
          <button
            onClick={onDismissIntro}
            aria-label="Close guide"
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
      )}
      {!node && (
        <div className="panel-scroll flex-1 overflow-y-auto px-6 pb-10 pt-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-amber-300/90">
            Paṭiccasamuppāda · Dependent Arising
          </p>
          <h2 className="font-display mt-3 text-[32px] font-semibold leading-[1.06] text-slate-50">
            Nothing here<br />stands alone.
          </h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-slate-400">
            This web maps <span className="text-slate-200">30 nodes of Buddhist philosophy</span> — suttas, paradoxes,
            paths, meditations and states of mind — as a single tissue of conditionality. When this is, that is.
            Select any luminous node to read its story and follow its threads.
          </p>

          <h3 className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">Begin with a paradox</h3>
          <div className="mt-3 space-y-2">
            {paradoxNodes.map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigate(p.id)}
                className="group w-full rounded-xl border border-rose-300/10 bg-rose-400/[0.05] px-4 py-3 text-left transition hover:border-rose-300/30 hover:bg-rose-400/[0.1]"
              >
                <span className="flex items-center gap-2">
                  <InfinityIcon size={14} className="text-rose-300" />
                  <span className="text-[13.5px] font-semibold text-slate-100">{p.label}</span>
                </span>
                <span className="mt-1.5 line-clamp-3 block text-[12px] leading-snug text-slate-400 transition group-hover:text-slate-300">
                  {p.paradox}
                </span>
              </button>
            ))}
          </div>

          <h3 className="mt-8 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">How to read the threads</h3>
          <ul className="mt-3 space-y-2.5">
            {EDGE_ORDER.map((t) => (
              <li key={t} className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2">
                <EdgeSample type={t} />
                <span className="text-[11px] font-semibold text-slate-300">{EDGE_META[t].label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[11px] leading-relaxed text-slate-500">
            Drag nodes · scroll to zoom · hover to trace a neighbourhood · click the background to let go.
          </p>
        </div>
      )}
    </aside>
  );
}
