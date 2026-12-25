import { useEffect, useRef } from "react";

const HORIZONTAL_BEAMS = [
  { top: "128px", width: "180px", color: "var(--beam-1)", duration: "7.5s", delay: "0s" },
  { top: "320px", width: "220px", color: "var(--beam-2)", duration: "9.2s", delay: "-3.1s" },
  { top: "512px", width: "160px", color: "var(--beam-3)", duration: "8.4s", delay: "-5.4s" },
  { top: "704px", width: "200px", color: "var(--beam-1)", duration: "10.1s", delay: "-1.8s" },
];

const VERTICAL_BEAMS = [
  { left: "192px", height: "160px", color: "var(--beam-1)", duration: "8.8s", delay: "-1.5s" },
  { left: "512px", height: "200px", color: "var(--beam-2)", duration: "10.4s", delay: "-4.6s" },
  { left: "896px", height: "170px", color: "var(--beam-1)", duration: "9.4s", delay: "-7.2s" },
  { left: "1216px", height: "190px", color: "var(--beam-3)", duration: "11.2s", delay: "-2.9s" },
];

const METEORS = [
  { left: "26%", top: "-12px", width: "130px", color: "var(--beam-1)", duration: "8.5s", delay: "-1.2s" },
  { left: "58%", top: "-12px", width: "150px", color: "var(--beam-2)", duration: "10.2s", delay: "-4.8s" },
  { left: "84%", top: "48px", width: "120px", color: "var(--beam-3)", duration: "9.6s", delay: "-7.1s" },
  { left: "96%", top: "160px", width: "140px", color: "var(--beam-1)", duration: "11.4s", delay: "-3.4s" },
];

export default function SiteBackground() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let nextX = 0;
    let nextY = 0;

    const commit = () => {
      raf = 0;
      el.style.setProperty("--bg-mx", `${nextX}px`);
      el.style.setProperty("--bg-my", `${nextY}px`);
    };

    const onMove = (e) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!raf) raf = requestAnimationFrame(commit);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="site-bg-root pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Drifting vibrant aurora clouds (soft radial gradients without GPU-heavy blur-3xl) */}
      <div className="site-aurora-1 absolute -left-32 -top-32 h-[38rem] w-[38rem] rounded-full" />
      <div className="site-aurora-2 absolute right-[-8rem] top-[12%] h-[40rem] w-[40rem] rounded-full" />
      <div className="site-aurora-3 absolute -bottom-40 left-[28%] h-[38rem] w-[38rem] rounded-full" />

      {/* Architectural 64px grid */}
      <div className="site-grid absolute inset-0" />

      {/* Cursor-reactive grid intersection lights + halo */}
      <div className="site-grid-highlight absolute inset-0" />
      <div className="site-cursor-glow absolute inset-0" />

      {/* Infinite running light beams aligned to 64px grid lines */}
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

      {/* Subtle infinite diagonal meteor streaks */}
      {METEORS.map((m, i) => (
        <span
          key={`m-${i}`}
          className="bg-meteor"
          style={{
            left: m.left,
            top: m.top,
            width: m.width,
            background: `linear-gradient(90deg, ${m.color}, transparent)`,
            boxShadow: `0 0 10px ${m.color}`,
            animationDuration: m.duration,
            animationDelay: m.delay,
          }}
        >
          <span
            className="absolute left-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white"
            style={{ boxShadow: `0 0 8px 2px ${m.color}` }}
          />
        </span>
      ))}
    </div>
  );
}
