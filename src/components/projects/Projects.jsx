import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Section from "../layout/Section";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import ProjectDialog from "./ProjectDialog";
import GithubIcon from "../layout/GithubIcon";
import { projects } from "../../data/projects";
import { site } from "../../data/site";

const NAMED = ["Web", "Frontend", "Backend", "Database"];
const FILTERS = ["All", ...NAMED, "TypeScript", "JavaScript", "C#", "Other"];
const matches = (p, f) =>
  f === "All" ||
  p.category === f ||
  p.technologies.includes(f) ||
  (f === "Other" && !NAMED.includes(p.category));
const STEPS = ["Plan", "Build", "Test", "Ship"];

function getBentoSpan(total, index) {
  if (total === 1) return { spanClass: "md:col-span-12", wide: true };
  if (total === 2) return { spanClass: "md:col-span-6", wide: false };

  // For any odd count (3, 5, 7, ...), lead with a full-width spotlight card
  // so every following row forms a complete 12-column bento pair with no orphans.
  const isOdd = total % 2 === 1;
  if (isOdd && index === 0) {
    return { spanClass: "md:col-span-12", wide: true };
  }

  const pairIndex = isOdd ? index - 1 : index;
  const row = Math.floor(pairIndex / 2);
  const posInRow = pairIndex % 2;
  const isWideSlot = row % 2 === 0 ? posInRow === 0 : posInRow === 1;

  return {
    spanClass: isWideSlot
      ? "md:col-span-6 lg:col-span-7"
      : "md:col-span-6 lg:col-span-5",
    wide: isWideSlot,
  };
}

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-line p-8 md:p-12">
      <ol className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-3 md:gap-4">
            <span
              className={`rounded-lg border px-5 py-3 font-mono text-sm uppercase tracking-widest ${i === 1 ? "border-accent text-accent" : "border-line text-muted"}`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <>
                <ArrowRight
                  size={16}
                  className="hidden text-muted md:block"
                  aria-hidden="true"
                />
                <ArrowDown
                  size={16}
                  className="text-muted md:hidden"
                  aria-hidden="true"
                />
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-md text-muted">
        Projects appear here as I finish them. Work in progress and experiments
        live on GitHub.
      </p>
      <a
        href={site.github}
        target="_blank"
        rel="noreferrer"
        className="btn mt-6"
      >
        <GithubIcon size={16} />
        Follow on GitHub
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const { available, counts } = useMemo(() => {
    const c = {};
    const avail = FILTERS.filter((f) => {
      const n = projects.filter((p) => matches(p, f)).length;
      c[f] = n;
      return n > 0;
    });
    return { available: avail, counts: c };
  }, []);

  const visible = projects.filter((p) => matches(p, filter));
  const sorted = [
    ...visible.filter((p) => p.featured),
    ...visible.filter((p) => !p.featured),
  ];

  return (
    <Section
      id="projects"
      index="03"
      label="PROJECTS"
      title="Building practical software, one project at a time."
      wide
    >
      {projects.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ProjectFilter
              filters={available}
              counts={counts}
              value={filter}
              onChange={setFilter}
            />
            <p className="font-mono text-xs text-muted">
              Showing {sorted.length} of {projects.length} projects
            </p>
          </div>
          <div
            key={filter}
            className="mt-8 grid gap-6 md:grid-cols-12"
          >
            {sorted.map((p, i) => {
              const { spanClass, wide } = getBentoSpan(sorted.length, i);
              return (
                <ProjectCard
                  key={p.id}
                  project={p}
                  number={i + 1}
                  index={i}
                  spanClass={spanClass}
                  wide={wide}
                  onOpen={setSelected}
                />
              );
            })}
          </div>
        </>
      )}
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
