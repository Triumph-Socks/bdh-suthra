import { useMemo } from "react";

/** Layered ambient cosmos behind the graph: nebulas + twinkling stars. */
export default function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 130 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 1.9 + 0.6,
        delay: Math.random() * 6,
        dur: 3 + Math.random() * 5,
        o: 0.25 + Math.random() * 0.6,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* deep space base */}
      <div className="absolute inset-0 bg-[#060a12]" />
      {/* nebulas */}
      <div
        className="nebula left-[-12%] top-[-18%] h-[60vh] w-[60vw]"
        style={{ background: "radial-gradient(circle, rgba(30,120,120,0.55), transparent 65%)" }}
      />
      <div
        className="nebula bottom-[-25%] right-[-10%] h-[70vh] w-[55vw]"
        style={{ background: "radial-gradient(circle, rgba(150,105,35,0.4), transparent 65%)", animationDelay: "-9s" }}
      />
      <div
        className="nebula left-[30%] top-[38%] h-[55vh] w-[45vw]"
        style={{ background: "radial-gradient(circle, rgba(96,70,150,0.3), transparent 62%)", animationDelay: "-17s" }}
      />
      {/* stars */}
      {stars.map((st) => (
        <span
          key={st.id}
          className="star"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s,
            height: st.s,
            opacity: st.o,
            animationDelay: `${st.delay}s`,
            animationDuration: `${st.dur}s`,
          }}
        />
      ))}
      {/* vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(3,5,10,0.55)_100%)]" />
    </div>
  );
}
