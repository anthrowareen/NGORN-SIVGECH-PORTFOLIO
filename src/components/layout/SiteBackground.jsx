import { useEffect, useRef } from "react";

const HORIZONTAL_BEAMS = [
  { top: "192px", width: "180px", color: "var(--beam-1)", duration: "8.8s", delay: "0s" },
  { top: "448px", width: "210px", color: "var(--beam-2)", duration: "10.6s", delay: "-4.2s" },
  { top: "704px", width: "170px", color: "var(--beam-3)", duration: "9.8s", delay: "-6.8s" },
];

const VERTICAL_BEAMS = [
  { left: "256px", height: "170px", color: "var(--beam-1)", duration: "10.2s", delay: "-2.1s" },
  { left: "896px", height: "190px", color: "var(--beam-2)", duration: "11.8s", delay: "-6.4s" },
];

/* Diagonal shooting meteors using pure radial/linear gradients (no box-shadow) */
const METEORS = [
  { left: "32%", top: "-10px", width: "130px", color: "var(--beam-1)", duration: "9.2s", delay: "-1.6s" },
  { left: "68%", top: "-10px", width: "145px", color: "var(--beam-2)", duration: "11.4s", delay: "-5.8s" },
  { left: "92%", top: "96px", width: "120px", color: "var(--beam-3)", duration: "10.5s", delay: "-3.4s" },
];

/* Subtle pulsing sparks snapped to 64px grid intersections */
const GRID_SPARKS = [
  { left: "192px", top: "192px", color: "var(--beam-1)", duration: "4.6s", delay: "0s" },
  { left: "512px", top: "320px", color: "var(--beam-2)", duration: "5.4s", delay: "-1.8s" },
  { left: "896px", top: "192px", color: "var(--beam-3)", duration: "5.0s", delay: "-3.1s" },
  { left: "320px", top: "576px", color: "var(--beam-2)", duration: "6.0s", delay: "-2.4s" },
  { left: "1088px", top: "512px", color: "var(--beam-1)", duration: "4.8s", delay: "-0.9s" },
];

export default function SiteBackground() {
  const orbRef = useRef(null);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;
    if (
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let visible = false;

    const commit = () => {
      raf = 0;
      orb.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        orb.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(commit);
    };

    const onLeave = () => {
      visible = false;
      orb.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="site-bg-root pointer-events-none fixed inset-x-0 top-0 -z-10 overflow-hidden"
    >
      {/* Gently drifting soft radial aurora glows (pure translate3d, no blur filter) */}
      <div className="site-aurora-1 absolute -left-32 -top-32 h-152 w-152 rounded-full" />
      <div className="site-aurora-2 absolute -right-32 top-[12%] h-160 w-160 rounded-full" />
      <div className="site-aurora-3 absolute -bottom-40 left-[28%] h-152 w-152 rounded-full" />

      {/* Architectural 64px grid */}
      <div className="site-grid absolute inset-0" />

      {/* Single GPU-translated cursor orb (zero sibling style recalculation) */}
      <div ref={orbRef} className="site-cursor-orb" />

      {/* Pulsing sparks at 64px grid intersections */}
      {GRID_SPARKS.map((s, i) => (
        <span
          key={`sp-${i}`}
          className="bg-spark"
          style={{
            left: s.left,
            top: s.top,
            background: `radial-gradient(circle, #ffffff 0%, ${s.color} 45%, transparent 75%)`,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* 5 GPU-composited grid light beams */}
      {HORIZONTAL_BEAMS.map((b, i) => (
        <span
          key={`hx-${i}`}
          className="bg-beam-x"
          style={{
            top: b.top,
            width: b.width,
            background: `linear-gradient(90deg, transparent, ${b.color}, #ffffff, transparent)`,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}

      {VERTICAL_BEAMS.map((b, i) => (
        <span
          key={`vy-${i}`}
          className="bg-beam-y"
          style={{
            left: b.left,
            height: b.height,
            background: `linear-gradient(180deg, transparent, ${b.color}, #ffffff, transparent)`,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}

      {/* 3 lightweight diagonal shooting meteors (no box-shadow) */}
      {METEORS.map((m, i) => (
        <span
          key={`m-${i}`}
          className="bg-meteor"
          style={{
            left: m.left,
            top: m.top,
            width: m.width,
            background: `linear-gradient(90deg, ${m.color}, transparent)`,
            animationDuration: m.duration,
            animationDelay: m.delay,
          }}
        >
          <span
            className="absolute -left-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full"
            style={{
              background: `radial-gradient(circle, #ffffff 0%, ${m.color} 50%, transparent 75%)`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
