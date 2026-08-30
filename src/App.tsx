import { useCallback, useEffect, useMemo, useState } from "react";
import { Info } from "lucide-react";
import { LINKS, NODES } from "./data/buddhism";
import type { NodeCategory } from "./data/buddhism";
import { buildAdjacency, prepareLinks, prepareNodes } from "./lib/graphUtils";
import type { SimLink, SimNode } from "./lib/graphUtils";
import GraphCanvas from "./components/GraphCanvas";
import TopBar from "./components/TopBar";
import DetailSidebar from "./components/DetailSidebar";
import Legend from "./components/Legend";
import Starfield from "./components/Starfield";

const ALL_ON: Record<NodeCategory, boolean> = {
  sutta: true,
  concept: true,
  practice: true,
  meditation: true,
  state: true,
};

export default function App() {
  const [enabled, setEnabled] = useState<Record<NodeCategory, boolean>>(ALL_ON);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  /** id of the constellation root when isolation is active (decoupled from
   *  selection so clicking nodes doesn't rebuild the simulation) */
  const [isolateRoot, setIsolateRoot] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [focusN, setFocusN] = useState(0);
  const [introOpen, setIntroOpen] = useState(true);

  const counts = useMemo(() => {
    const c: Record<NodeCategory, number> = { sutta: 0, concept: 0, practice: 0, meditation: 0, state: 0 };
    for (const n of NODES) c[n.category]++;
    return c;
  }, []);

  /* ------------------------- derived graph data ------------------------- */

  const { simNodes, simLinks, adjacency, nodesById } = useMemo(() => {
    const fullAdj = buildAdjacency(LINKS);

    let visibleNodes = NODES.filter((n) => enabled[n.category]);
    let visibleLinks = LINKS.filter(
      (l) =>
        enabled[NODES.find((n) => n.id === l.source)!.category] &&
        enabled[NODES.find((n) => n.id === l.target)!.category]
    );

    // constellation isolation: keep only the root node + its neighbours
    if (isolateRoot && visibleNodes.some((n) => n.id === isolateRoot)) {
      const keep = new Set<string>([isolateRoot, ...(fullAdj.get(isolateRoot) ?? [])]);
      visibleNodes = visibleNodes.filter((n) => keep.has(n.id));
      visibleLinks = visibleLinks.filter((l) => keep.has(l.source) && keep.has(l.target));
    }

    const simNodes: SimNode[] = prepareNodes(visibleNodes, LINKS);
    const simLinks: SimLink[] = prepareLinks(visibleLinks);
    const adjacency = buildAdjacency(visibleLinks);
    const nodesById = new Map(simNodes.map((n) => [n.id, n]));
    return { simNodes, simLinks, adjacency, nodesById };
  }, [enabled, isolateRoot]);

  const selectedNode = selectedId ? nodesById.get(selectedId) ?? null : null;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return simNodes
      .filter((n) => n.label.toLowerCase().includes(q) || n.pali.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, simNodes]);

  const paradoxNodes = useMemo(
    () => NODES.filter((n) => n.category === "concept" && n.paradox),
    []
  );

  /* ------------------------------ handlers ------------------------------ */

  const handleSelect = useCallback((id: string | null) => {
    setSelectedId(id);
    if (id == null) setIsolateRoot(null);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const node = NODES.find((n) => n.id === id);
    if (!node) return;
    setEnabled((e) => ({ ...e, [node.category]: true }));
    setIsolateRoot(null);
    setSelectedId(id);
    setFocusN((n) => n + 1);
  }, []);

  const handleToggleCat = useCallback(
    (c: NodeCategory) => {
      setEnabled((e) => {
        const next = { ...e, [c]: !e[c] };
        const sel = selectedId ? NODES.find((n) => n.id === selectedId) : null;
        if (sel && sel.category === c && !next[c]) {
          setSelectedId(null);
          setIsolateRoot(null);
        }
        const root = isolateRoot ? NODES.find((n) => n.id === isolateRoot) : null;
        if (root && root.category === c && !next[c]) {
          setIsolateRoot(null);
        }
        return next;
      });
    },
    [selectedId, isolateRoot]
  );

  const handleCenter = useCallback(() => setFocusN((n) => n + 1), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedId(null);
        setIsolateRoot(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ------------------------------- render ------------------------------- */

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#060a12] font-body text-slate-200 antialiased">
      <Starfield />

      <GraphCanvas
        nodes={simNodes}
        links={simLinks}
        adjacency={adjacency}
        selectedId={selectedId}
        focusN={focusN}
        onSelect={handleSelect}
      />

      <TopBar
        enabled={enabled}
        counts={counts}
        onToggle={handleToggleCat}
        query={query}
        onQuery={setQuery}
        results={searchResults}
        onPick={handleNavigate}
      />

      <Legend />

      {/* reopen the field guide */}
      {!introOpen && !selectedNode && (
        <button
          onClick={() => setIntroOpen(true)}
          className="fade-up absolute bottom-[178px] right-5 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-[#0a111f]/85 px-4 py-2 text-[11px] font-semibold text-slate-300 shadow-[0_10px_40px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-amber-300/40 hover:text-amber-200 active:scale-95"
        >
          <Info size={13} className="text-amber-300" />
          About this web
        </button>
      )}

      {/* stats strip */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <p className="rounded-full border border-white/8 bg-[#0a111f]/70 px-4 py-1.5 text-[10.5px] font-medium tracking-wide text-slate-500 backdrop-blur-sm">
          <span className="text-slate-300 tabular-nums">{simNodes.length}</span> luminous nodes ·{" "}
          <span className="text-slate-300 tabular-nums">{simLinks.length}</span> threads of conditionality
          {isolateRoot && <span className="ml-2 text-amber-300">· constellation isolated</span>}
        </p>
      </div>

      <DetailSidebar
        node={selectedNode}
        links={simLinks}
        nodesById={nodesById}
        paradoxNodes={paradoxNodes}
        isolate={isolateRoot != null}
        introOpen={introOpen}
        onToggleIsolate={() => setIsolateRoot((v) => (v ? null : selectedId))}
        onNavigate={handleNavigate}
        onCenter={handleCenter}
        onClose={() => handleSelect(null)}
        onDismissIntro={() => setIntroOpen(false)}
      />
    </div>
  );
}
