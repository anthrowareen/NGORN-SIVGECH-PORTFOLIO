import { useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import GithubIcon from "../layout/GithubIcon";
import ProjectPlaceholder from "./ProjectPlaceholder";

function formatDomain(url) {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const FALLBACK_PALETTES = [
  ["#2563eb", "#06b6d4"],
  ["#059669", "#f59e0b"],
  ["#f43f5e", "#fb923c"],
  ["#10b981", "#38bdf8"],
  ["#7c3aed", "#ec4899"],
  ["#0891b2", "#22c55e"],
];

export default function ProjectCard({
  project,
  number,
  spanClass = "md:col-span-6",
  wide = false,
  index = 0,
  onOpen,
}) {
  const [imgOk, setImgOk] = useState(Boolean(project.image));
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const [fallbackPrimary, fallbackSecondary] =
    FALLBACK_PALETTES[index % FALLBACK_PALETTES.length];
  const accent = project.accent || fallbackPrimary;
  const accentSecondary = project.accentSecondary || fallbackSecondary;
  const domain = formatDomain(project.demo);

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        "--p-accent": accent,
        "--p-accent-2": accentSecondary,
        "--beam-delay": `${-(index % 4) * 1.25}s`,
        animationDelay: `${Math.min(index, 6) * 85}ms`,
      }}
      className={`project-card group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface ${spanClass}`}
    >
      {/* Infinite running light beam around card border */}
      <span
        aria-hidden="true"
        className="project-border-beam pointer-events-none z-20"
      />

      {/* Pointer-following radial spotlight */}
      <div
        aria-hidden="true"
        className="project-spotlight pointer-events-none absolute inset-0 z-0"
      />

      {/* Interactive visual stage with browser frame */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Inspect ${project.title} details`}
        className="project-stage relative z-10 block w-full cursor-pointer overflow-hidden border-b border-line p-4 pb-0 text-left sm:p-5 sm:pb-0"
      >
        <div
          aria-hidden="true"
          className="project-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3"
        />

        <div className="overflow-hidden rounded-t-xl border border-b-0 border-line/80 bg-surface shadow-lg shadow-black/15 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          {/* Browser chrome bar */}
          <div className="flex items-center justify-between gap-2 border-b border-line/80 bg-surface/95 px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line transition-colors duration-300 group-hover:bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-line transition-colors duration-300 group-hover:bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-line transition-colors duration-300 group-hover:bg-emerald-400" />
            </div>
            {domain && (
              <span className="max-w-[65%] truncate rounded-md border border-line/70 bg-bg/70 px-2 py-0.5 font-mono text-[11px] text-muted">
                {domain}
              </span>
            )}
            <span
              className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: "var(--p-accent)" }}
              aria-hidden="true"
            />
          </div>

          {/* Screenshot */}
          <div className={`overflow-hidden ${wide ? "aspect-[16/9]" : "aspect-video"}`}>
            {imgOk ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading="lazy"
                onError={() => setImgOk(false)}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <ProjectPlaceholder />
            )}
          </div>
        </div>
      </button>

      {/* Card body */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--p-accent)" }}
              aria-hidden="true"
            />
            <span style={{ color: "var(--p-accent)" }}>
              {String(number).padStart(2, "0")} · {project.category}
            </span>
          </div>

          {(project.tagline || project.status) && (
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
              style={{
                color: "var(--p-accent)",
                backgroundColor:
                  "color-mix(in srgb, var(--p-accent) 12%, transparent)",
                border:
                  "1px solid color-mix(in srgb, var(--p-accent) 28%, transparent)",
              }}
            >
              {project.tagline || project.status}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-left transition-colors duration-200 hover:text-[var(--p-accent)]"
          >
            <span>{project.title}</span>
            <ArrowUpRight
              size={19}
              className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--p-accent)]"
            />
          </button>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Tech stack pills */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:border-[color-mix(in_srgb,var(--p-accent)_32%,var(--line))]"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* Direct action bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                style={{
                  background:
                    "linear-gradient(135deg, var(--p-accent), color-mix(in srgb, var(--p-accent) 76%, #09090b))",
                }}
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line bg-bg/50 px-3 text-xs font-medium text-muted transition-colors hover:border-[var(--p-accent)] hover:text-fg"
              >
                <GithubIcon size={14} />
                Code
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-bg/50 px-3 font-mono text-xs font-medium text-muted transition-colors hover:border-[var(--p-accent)] hover:text-[var(--p-accent)]"
          >
            <Layers size={14} />
            Case Study
          </button>
        </div>
      </div>
    </article>
  );
}
