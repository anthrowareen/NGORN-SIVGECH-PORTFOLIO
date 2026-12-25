import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export default function ProjectFilter({ filters, counts, value, onChange }) {
  const containerRef = useRef(null);
  const btnRefs = useRef(new Map());
  const [pill, setPill] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const updatePill = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current.get(value);
    if (!container || !activeBtn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    setPill({
      left: bRect.left - cRect.left,
      top: bRect.top - cRect.top,
      width: bRect.width,
      height: bRect.height,
      ready: true,
    });
  }, [value]);

  useLayoutEffect(() => {
    updatePill();
  }, [updatePill, filters]);

  useEffect(() => {
    window.addEventListener("resize", updatePill);
    const el = containerRef.current;
    const ro = el && "ResizeObserver" in window ? new ResizeObserver(updatePill) : null;
    if (ro && el) ro.observe(el);
    document.fonts?.ready?.then(updatePill);
    return () => {
      window.removeEventListener("resize", updatePill);
      ro?.disconnect();
    };
  }, [updatePill]);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Filter projects"
      className="relative inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface/95 p-1.5 md:bg-surface/80 md:backdrop-blur-sm"
    >
      {pill.ready && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute rounded-lg bg-accent shadow-sm transition-all duration-300 ease-out"
          style={{
            transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
            width: `${pill.width}px`,
            height: `${pill.height}px`,
            top: 0,
            left: 0,
          }}
        />
      )}
      {filters.map((f) => {
        const active = value === f;
        const count = counts?.[f];
        return (
          <button
            key={f}
            ref={(el) => {
              if (el) btnRefs.current.set(f, el);
              else btnRefs.current.delete(f);
            }}
            type="button"
            onClick={() => onChange(f)}
            aria-pressed={active}
            className={`relative z-10 inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 ${
              active ? "text-bg" : "text-muted hover:text-fg"
            }`}
          >
            <span>{f}</span>
            {typeof count === "number" && (
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none transition-colors ${
                  active
                    ? "bg-bg/20 text-bg"
                    : "bg-line/70 text-muted"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
