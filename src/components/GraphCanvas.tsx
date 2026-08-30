import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ComponentType } from "react";
import RawForceGraph from "react-force-graph-2d";
import { forceCollide, forceX, forceY } from "d3-force";
import { Maximize2, Minus, Plus } from "lucide-react";
import { CATEGORY_META, EDGE_META } from "../data/buddhism";
import type { NodeCategory } from "../data/buddhism";
import type { SimLink, SimNode } from "../lib/graphUtils";
import { driftPos, withAlpha, lighten, darken } from "../lib/graphUtils";

/* the library ships loose typings; cast to a permissive component type */
const ForceGraph2D = RawForceGraph as unknown as ComponentType<any>;

interface Props {
  nodes: SimNode[];
  links: SimLink[];
  adjacency: Map<string, Set<string>>;
  selectedId: string | null;
  focusN: number;
  onSelect: (id: string | null) => void;
}

/* ------------------------- glyph drawing ------------------------- */

function drawGlyph(ctx: CanvasRenderingContext2D, category: NodeCategory, s: number) {
  ctx.beginPath();
  if (category === "sutta") {
    // scroll / page with lines
    const w = s * 0.72;
    const h = s * 0.95;
    ctx.roundRect(-w, -h, w * 2, h * 2, s * 0.28);
    ctx.moveTo(-w * 0.5, -h * 0.42);
    ctx.lineTo(w * 0.5, -h * 0.42);
    ctx.moveTo(-w * 0.5, 0.02 * s);
    ctx.lineTo(w * 0.5, 0.02 * s);
    ctx.moveTo(-w * 0.5, h * 0.46);
    ctx.lineTo(w * 0.18, h * 0.46);
  } else if (category === "concept") {
    // figure-eight / infinity — the paradox knot
    ctx.arc(-s * 0.36, 0, s * 0.36, 0, Math.PI * 2);
    ctx.moveTo(s * 0.72, 0);
    ctx.arc(s * 0.36, 0, s * 0.36, 0, Math.PI * 2);
  } else if (category === "practice") {
    // dharma wheel
    const R = s * 0.88;
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.moveTo(s * 0.24, 0);
    ctx.arc(0, 0, s * 0.24, 0, Math.PI * 2);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.moveTo(Math.cos(a) * s * 0.24, Math.sin(a) * s * 0.24);
      ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
    }
  } else if (category === "meditation") {
    // lotus — three petals over a water arc
    const petal = (tilt: number, len: number, wid: number) => {
      const bx = Math.sin(tilt) * s * 0.1;
      const by = s * 0.42;
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - wid, by - len * 0.7, Math.sin(tilt) * s * 0.52, by - len);
      ctx.quadraticCurveTo(bx + wid, by - len * 0.7, bx, by);
    };
    petal(0, s * 1.28, s * 0.3);
    petal(-0.7, s * 1.0, s * 0.26);
    petal(0.7, s * 1.0, s * 0.26);
    ctx.moveTo(-s * 0.82, s * 0.52);
    ctx.quadraticCurveTo(0, s * 0.86, s * 0.82, s * 0.52);
  } else {
    // spiral — the swirl of mind
    for (let a = 0; a <= Math.PI * 3.4; a += 0.22) {
      const rr = s * 0.12 + (a / (Math.PI * 3.4)) * s * 0.78;
      const x = Math.cos(a) * rr;
      const y = Math.sin(a) * rr;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
}

/* --------------------------- component --------------------------- */

export default function GraphCanvas({ nodes, links, adjacency, selectedId, focusN, onSelect }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<any>(null);
  const [size, setSize] = useState({ w: 960, h: 720 });
  const [hoverId, setHoverId] = useState<string | null>(null);

  // live view state read inside canvas callbacks without re-creating them
  const view = useRef({ hoverId, selectedId, adjacency });
  view.current = { hoverId, selectedId, adjacency };

  const nodesById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const graphData = useMemo(() => ({ nodes, links }), [nodes, links]);

  /* responsive sizing */
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
    });
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  /* force tuning — once on mount */
  useEffect(() => {
    const fg = fgRef.current;
    if (!fg) return;
    fg.d3Force("charge")?.strength(-360).distanceMax(640);
    fg.d3Force("link")
      ?.distance((l: SimLink) =>
        l.type === "expounded" ? 170 : l.type === "resolves" ? 122 : l.type === "conditioned" ? 138 : 108
      )
      .strength(0.42);
    fg.d3Force(
      "collide",
      forceCollide<SimNode>()
        .radius((n) => n.r + 16)
        .strength(0.9)
        .iterations(2)
    );
    fg.d3Force("x", forceX(0).strength(0.045));
    fg.d3Force("y", forceY(0).strength(0.06));
    const t = window.setTimeout(() => fg.zoomToFit(900, 90), 120);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* fly to the selected node whenever selection changes externally or internally */
  useEffect(() => {
    const fg = fgRef.current;
    if (!fg || !selectedId) return;
    const n = nodesById.get(selectedId);
    if (!n || n.x == null || n.y == null) return;
    const k = Math.max(Number(fg.zoom()) || 1, 1.75);
    fg.centerAt(n.x, n.y, 780);
    fg.zoom(k, 780);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, focusN, nodesById]);

  const zoomBy = (factor: number) => {
    const fg = fgRef.current;
    if (!fg) return;
    const center = fg.screen2GraphCoords(size.w / 2, size.h / 2);
    const k = Math.min(8, Math.max(0.25, (Number(fg.zoom()) || 1) * factor));
    fg.centerAt(center.x, center.y, 320);
    fg.zoom(k, 320);
  };

  /* --------------------------- link paint --------------------------- */

  const linkPaint = (rawLink: object, ctx: CanvasRenderingContext2D) => {
    const l = rawLink as SimLink & { source: SimNode | string; target: SimNode | string };
    const s = typeof l.source === "object" ? l.source : nodesById.get(l.source as string);
    const d = typeof l.target === "object" ? l.target : nodesById.get(l.target as string);
    if (!s || !d || s.x == null || d.x == null) return;

    const { selectedId: sel, hoverId: hov, adjacency: adj } = view.current;
    const activeId = hov ?? sel;
    const t = performance.now();
    const sp = driftPos(s, t);
    const dp = driftPos(d, t);

    const dx = dp.x - sp.x;
    const dy = dp.y - sp.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;
    const cx = (sp.x + dp.x) / 2 + nx * l.bend * dist;
    const cy = (sp.y + dp.y) / 2 + ny * l.bend * dist;

    // trim to node rims
    const trim = (px: number, py: number, tx: number, ty: number, r: number) => {
      const vx = tx - px;
      const vy = ty - py;
      const vd = Math.hypot(vx, vy) || 1;
      return { x: px + (vx / vd) * r, y: py + (vy / vd) * r };
    };
    const a = trim(sp.x, sp.y, cx, cy, s.r + 1.5);
    const b = trim(dp.x, dp.y, cx, cy, d.r + (EDGE_META[l.type].arrow ? 6 : 3));

    const meta = EDGE_META[l.type];
    const touchesActive = activeId != null && (s.id === activeId || d.id === activeId);
    const relatedActive = activeId != null && adj.get(activeId)?.has(s.id) && adj.get(activeId)?.has(d.id);
    let alpha = l.type === "expounded" ? 0.3 : 0.5;
    let width = l.type === "resolves" ? 1.7 : l.type === "conditioned" ? 1.35 : l.type === "cultivates" ? 1.25 : 0.8;

    if (activeId != null) {
      if (touchesActive) {
        alpha = 0.95;
        width += 0.9;
      } else if (relatedActive) {
        alpha *= 0.7;
      } else {
        alpha *= 0.055;
      }
    }

    const q = (u: number) => {
      const iu = 1 - u;
      return {
        x: iu * iu * a.x + 2 * iu * u * cx + u * u * b.x,
        y: iu * iu * a.y + 2 * iu * u * cy + u * u * b.y,
      };
    };

    const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
    grad.addColorStop(0, withAlpha(meta.color, alpha * 0.28));
    grad.addColorStop(1, withAlpha(meta.color, alpha));

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = width;
    ctx.lineCap = "round";

    if (l.type === "conditioned") {
      ctx.setLineDash([7, 8]);
      ctx.lineDashOffset = -(t * 0.032 + l.pOffset * 24);
    } else if (l.type === "cultivates") {
      ctx.setLineDash([1.4, 7.5]);
      ctx.lineDashOffset = -(t * 0.02 + l.pOffset * 18);
    }

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cx, cy, b.x, b.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;

    /* directional arrow */
    if (meta.arrow && alpha > 0.15) {
      const uA = Math.max(0.55, 1 - (d.r + 8) / dist);
      const pa = q(uA);
      const pb = q(Math.min(1, uA + 0.02));
      const ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
      const len = 7.5;
      ctx.fillStyle = withAlpha(meta.color, alpha);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - Math.cos(ang - 0.42) * len, b.y - Math.sin(ang - 0.42) * len);
      ctx.lineTo(b.x - Math.cos(ang + 0.42) * len, b.y - Math.sin(ang + 0.42) * len);
      ctx.closePath();
      ctx.fill();
    }

    /* travelling energy particles */
    if (meta.particles && alpha > 0.15) {
      const speed = l.type === "conditioned" ? 0.00016 : l.type === "resolves" ? 0.00012 : 0.0001;
      for (let i = 0; i < 2; i++) {
        const u = (t * speed + l.pOffset + i * 0.5) % 1;
        const p = q(u);
        ctx.shadowColor = meta.color;
        ctx.shadowBlur = 9;
        ctx.fillStyle = withAlpha(lighten(meta.color, 0.45), Math.min(1, alpha + 0.25));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
    ctx.restore();
  };

  /* --------------------------- node paint --------------------------- */

  const nodePaint = (rawNode: object, ctx: CanvasRenderingContext2D, scale: number) => {
    const node = rawNode as SimNode;
    const { selectedId: sel, hoverId: hov, adjacency: adj } = view.current;
    const activeId = hov ?? sel;
    const t = performance.now();
    const p = driftPos(node, t);
    const r = node.r;
    const color = CATEGORY_META[node.category].color;

    const isActive = node.id === activeId;
    const isSelected = node.id === sel;
    const connected = activeId != null && (node.id === activeId || !!adj.get(activeId)?.has(node.id));
    const dimmed = activeId != null && !connected;
    const alpha = dimmed ? 0.13 : 1;

    ctx.save();
    ctx.globalAlpha = alpha;

    // ambient aura
    const auraR = r * (isActive || isSelected ? 3.6 : 2.5);
    const aura = ctx.createRadialGradient(p.x, p.y, r * 0.35, p.x, p.y, auraR);
    aura.addColorStop(0, withAlpha(color, (isActive || isSelected ? 0.42 : 0.26)));
    aura.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(p.x, p.y, auraR, 0, Math.PI * 2);
    ctx.fill();

    // luminous core
    ctx.shadowColor = color;
    ctx.shadowBlur = isActive || isSelected ? 26 : 13;
    const core = ctx.createRadialGradient(p.x - r * 0.25, p.y - r * 0.3, r * 0.1, p.x, p.y, r);
    core.addColorStop(0, lighten(color, 0.62));
    core.addColorStop(0.5, lighten(color, 0.12));
    core.addColorStop(1, darken(color, 0.28));
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // rim
    ctx.strokeStyle = withAlpha(lighten(color, 0.45), 0.9);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();

    // category glyph
    ctx.strokeStyle = `rgba(255,255,255,${0.92})`;
    ctx.lineWidth = Math.max(1.05, r * 0.11);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawGlyph(ctx, node.category, r * 0.52);

    // selection pulse / hover ring
    if (isSelected) {
      const pr = r + 5 + Math.sin(t * 0.0042) * 2.2;
      ctx.strokeStyle = withAlpha(color, 0.8);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
      ctx.stroke();
    } else if (isActive) {
      ctx.strokeStyle = withAlpha(color, 0.5);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // label
    const hubAlways = node.r >= 15.5 && scale > 0.85;
    const show = isActive || isSelected || connected || scale > 1.55 || hubAlways;
    if (show) {
      let la = isActive || isSelected ? 1 : connected ? 0.92 : Math.min(0.85, Math.max(0, (scale - 1.1) / 0.6));
      if (dimmed) la *= 0.3;
      const fs = 11.5 / scale;
      ctx.font = `600 ${fs}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const ty = p.y + r + 7 / scale;
      ctx.lineWidth = 4 / scale;
      ctx.strokeStyle = `rgba(5,8,15,${0.88 * la})`;
      ctx.strokeText(node.label, p.x, ty);
      ctx.fillStyle = `rgba(226,235,249,${la})`;
      ctx.fillText(node.label, p.x, ty);
    }
    ctx.restore();
  };

  const pointerPaint = (rawNode: object, color: string, ctx: CanvasRenderingContext2D) => {
    const node = rawNode as SimNode;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(node.x ?? 0, node.y ?? 0, node.r + 5, 0, Math.PI * 2);
    ctx.fill();
  };

  /* ----------------------------- render ----------------------------- */

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        width={size.w}
        height={size.h}
        backgroundColor="rgba(0,0,0,0)"
        nodeLabel={() => ""}
        nodeRelSize={5}
        d3AlphaDecay={0.022}
        d3VelocityDecay={0.28}
        warmupTicks={90}
        nodeCanvasObject={nodePaint}
        nodeCanvasObjectMode={() => true}
        nodePointerAreaPaint={pointerPaint}
        linkCanvasObject={linkPaint}
        linkCanvasObjectMode={() => true}
        onNodeClick={(n: unknown) => n && onSelect((n as SimNode).id)}
        onNodeHover={(n: unknown) => {
          const id = n ? (n as SimNode).id : null;
          setHoverId(id);
          if (wrapRef.current) wrapRef.current.style.cursor = id ? "pointer" : "default";
        }}
        onBackgroundClick={() => onSelect(null)}
        enableNodeDrag={true}
        enableZoomInteraction={true}
        enablePanInteraction={true}
      />

      {/* zoom cluster */}
      <div className="absolute bottom-5 right-5 z-20 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0a111f]/85 shadow-[0_10px_40px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <button
          onClick={() => zoomBy(1.45)}
          aria-label="Zoom in"
          className="grid h-10 w-10 place-items-center text-slate-300 transition hover:bg-white/10 hover:text-amber-200 active:scale-90"
        >
          <Plus size={17} />
        </button>
        <div className="h-px bg-white/10" />
        <button
          onClick={() => zoomBy(1 / 1.45)}
          aria-label="Zoom out"
          className="grid h-10 w-10 place-items-center text-slate-300 transition hover:bg-white/10 hover:text-amber-200 active:scale-90"
        >
          <Minus size={17} />
        </button>
        <div className="h-px bg-white/10" />
        <button
          onClick={() => fgRef.current?.zoomToFit(700, 90)}
          aria-label="Fit view"
          className="grid h-10 w-10 place-items-center text-slate-300 transition hover:bg-white/10 hover:text-amber-200 active:scale-90"
        >
          <Maximize2 size={15} />
        </button>
      </div>
    </div>
  );
}
