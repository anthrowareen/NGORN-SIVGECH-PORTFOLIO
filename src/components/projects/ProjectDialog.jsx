import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ExternalLink, Lightbulb, Wrench, X } from "lucide-react";
import GithubIcon from "../layout/GithubIcon";

function Block({ title, children }) {
  return (
    <section className="mt-6">
      <h3
        className="font-mono text-xs uppercase tracking-widest"
        style={{ color: "var(--p-accent)" }}
      >
        {title}
      </h3>
      <div className="mt-2.5 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    setImgOk(Boolean(project?.image));
  }, [project]);

  useEffect(() => {
    const dialog = ref.current;

    if (project && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!project && dialog?.open) {
      dialog.close();
    }
  }, [project]);

  const p = project;
  const accent = p?.accent || "var(--accent)";
  const accentSecondary = p?.accentSecondary || accent;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      style={{
        "--p-accent": accent,
        "--p-accent-2": accentSecondary,
      }}
      className="project-dialog m-auto max-h-[88vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl"
    >
      {p && (
        <div>
          {/* Top infinite flowing vibrant accent ribbon */}
          <div
            aria-hidden="true"
            className="project-dialog-ribbon h-1 w-full"
          />

          {/* Hero visual banner */}
          {imgOk && p.image && (
            <div className="project-stage relative border-b border-line px-5 pt-5 sm:px-8 sm:pt-7">
              <button
                type="button"
                onClick={() => ref.current?.close()}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-line bg-surface/95 text-fg transition-colors hover:border-(--p-accent)"
              >
                <X size={18} />
              </button>

              <div className="overflow-hidden rounded-t-xl border border-b-0 border-line/80 bg-surface shadow-xl">
                <div className="flex items-center gap-1.5 border-b border-line/80 bg-surface px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} preview`}
                    onError={() => setImgOk(false)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium"
                    style={{ color: "var(--p-accent)" }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "var(--p-accent)" }}
                    />
                    {p.category || "Project"}
                  </span>

                  {(p.tagline || p.status) && (
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                      style={{
                        color: "var(--p-accent)",
                        backgroundColor:
                          "color-mix(in srgb, var(--p-accent) 12%, transparent)",
                        border:
                          "1px solid color-mix(in srgb, var(--p-accent) 28%, transparent)",
                      }}
                    >
                      {p.tagline || p.status}
                    </span>
                  )}
                </div>

                <h2
                  id="project-dialog-title"
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {p.title || "Untitled Project"}
                </h2>
              </div>

              {(!imgOk || !p.image) && (
                <button
                  type="button"
                  onClick={() => ref.current?.close()}
                  aria-label="Close project details"
                  className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-line hover:border-(--p-accent)"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Description */}
            <p
              id="project-dialog-description"
              className="mt-4 leading-relaxed text-muted"
            >
              {p.longDescription || p.description || "No description available."}
            </p>

            {/* Problem & Solution side-by-side */}
            {(p.problem || p.solution) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.problem && (
                  <div className="rounded-xl border border-line bg-bg/60 p-4">
                    <h3
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--p-accent)" }}
                    >
                      Problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {p.problem}
                    </p>
                  </div>
                )}

                {p.solution && (
                  <div
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--p-accent) 7%, var(--bg))",
                      border:
                        "1px solid color-mix(in srgb, var(--p-accent) 26%, var(--line))",
                    }}
                  >
                    <h3
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--p-accent)" }}
                    >
                      Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {p.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key features */}
            {p.features?.length > 0 && (
              <Block title="Key features">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {p.features.map((item, index) => (
                    <li
                      key={`${item}-${index}`}
                      className="flex items-start gap-2.5 rounded-lg border border-line/70 bg-bg/40 px-3 py-2.5 text-sm text-muted"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--p-accent)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {/* Challenges & What I Learned */}
            {(p.challenges?.length > 0 || p.lessons?.length > 0) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {p.challenges?.length > 0 && (
                  <div className="rounded-xl border border-line bg-bg/50 p-4">
                    <h3
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--p-accent)" }}
                    >
                      <Wrench size={13} />
                      Challenges
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
                      {p.challenges.map((item, idx) => (
                        <li key={`${item}-${idx}`} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--p-accent)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {p.lessons?.length > 0 && (
                  <div className="rounded-xl border border-line bg-bg/50 p-4">
                    <h3
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest"
                      style={{ color: "var(--p-accent)" }}
                    >
                      <Lightbulb size={13} />
                      What I learned
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
                      {p.lessons.map((item, idx) => (
                        <li key={`${item}-${idx}`} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--p-accent-2)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Tech stack */}
            {p.technologies?.length > 0 && (
              <Block title="Tech stack">
                <ul className="flex flex-wrap gap-2">
                  {p.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-line bg-bg/70 px-3 py-1 font-mono text-xs text-fg"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {/* Project links */}
            {(p.github || p.demo) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
                {p.demo && (
                  <a
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--p-accent), color-mix(in srgb, var(--p-accent) 76%, #09090b))",
                    }}
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}

                {p.github && (
                  <a
                    className="btn rounded-xl"
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon size={16} />
                    View on GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
