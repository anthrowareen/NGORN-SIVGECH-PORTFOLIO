import { useState } from "react";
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
  index = 0,
  onOpen,
}) {
  const [imgOk, setImgOk] = useState(Boolean(project.image));

  const [fallbackPrimary, fallbackSecondary] =
    FALLBACK_PALETTES[index % FALLBACK_PALETTES.length];
  const accent = project.accent || fallbackPrimary;
  const accentSecondary = project.accentSecondary || fallbackSecondary;
  const domain = formatDomain(project.demo);

  return (
    <div
      style={{
        "--p-accent": accent,
        "--p-accent-2": accentSecondary,
        "--flash-delay": `${-(index % 4) * 1.8}s`,
        animationDelay: `${Math.min(index, 6) * 70}ms`,
      }}
      className="project-glass-frame group flex h-full min-w-0 flex-col"
    >
      <article className="project-glass-card flex h-full flex-col p-5 sm:p-6 md:backdrop-blur-sm">
        {/* Infinite GPU-only flashlight sheen & top-rim glint */}
        <span aria-hidden="true" className="project-glass-rim-flash z-20" />
        <span aria-hidden="true" className="project-glass-flash z-20" />
        {/* Top metadata row */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <span
            className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-medium"
            style={{ color: "var(--p-accent)" }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--p-accent)" }}
              aria-hidden="true"
            />
            {String(number).padStart(2, "0")} · {project.category}
          </span>

          {domain ? (
            <span className="min-w-0 truncate rounded-full border border-line/80 bg-surface/55 px-2.5 py-0.5 font-mono text-[11px] text-muted">
              {domain}
            </span>
          ) : (
            (project.tagline || project.status) && (
              <span className="min-w-0 truncate rounded-full border border-line/80 bg-surface/55 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                {project.tagline || project.status}
              </span>
            )
          )}
        </div>

        {/* Title & concise 2-line pitch at top for immediate reading + symmetric height */}
        <div className="relative z-10 mt-3.5">
          <h3 className="text-xl font-semibold tracking-tight sm:text-[1.35rem]">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-left transition-colors duration-200 hover:text-(--p-accent)"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--p-accent)"
              />
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 min-h-11 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        {/* Recessed glass preview frame */}
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Inspect ${project.title} details`}
          className="project-stage relative z-10 mt-4 block w-full cursor-pointer overflow-hidden rounded-xl border border-line/75 p-2.5 text-left"
        >
          <div className="aspect-video overflow-hidden rounded-lg border border-line/70 bg-surface shadow-sm">
            {imgOk ? (
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                decoding="async"
                onError={() => setImgOk(false)}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <ProjectPlaceholder />
            )}
          </div>
        </button>

        {/* Tech stack pills */}
        <ul className="relative z-10 mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line/80 bg-surface/50 px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:border-[color-mix(in_srgb,var(--p-accent)_32%,var(--line))]"
            >
              {t}
            </li>
          ))}
        </ul>

        {/* Symmetric bottom-pinned action bar */}
        <div className="relative z-10 mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-4">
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
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line/80 bg-surface/50 px-3 text-xs font-medium text-muted transition-colors hover:border-(--p-accent) hover:text-fg"
                >
                  <GithubIcon size={14} />
                  Code
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-line/80 bg-surface/50 px-3 font-mono text-xs font-medium text-muted transition-colors hover:border-(--p-accent) hover:text-(--p-accent)"
            >
              <Layers size={14} />
              Case Study
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
