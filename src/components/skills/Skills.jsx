import Section from "../layout/Section";
import SkillItem from "./SkillItem";
import { skills } from "../../data/skills";

const LEGEND = [
  { label: "Project / Daily Use", dot: "bg-emerald-500 dark:bg-emerald-400" },
  { label: "Academic", dot: "bg-sky-500 dark:bg-sky-400" },
  { label: "Learning", dot: "bg-amber-500 dark:bg-amber-400" },
];

export default function Skills() {
  return (
    <Section id="skills" index="02" label="SKILLS" title="Technical stack">
      {/* Compact legend so reviewers can scan experience levels immediately */}
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-line bg-surface/95 px-4 py-3 md:bg-surface/80 md:backdrop-blur-md">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Level:
        </span>
        {LEGEND.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-2 text-xs text-fg/90"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`}
            />
            {item.label}
          </span>
        ))}
      </div>

      <div className="space-y-4">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className="rounded-2xl border border-line bg-surface/95 p-4 sm:p-5 md:bg-surface/80 md:backdrop-blur-md"
          >
            <div className="mb-3.5 flex items-center justify-between gap-2 border-b border-line/70 pb-3">
              <h3 className="font-mono text-sm font-medium text-fg">
                <span className="text-accent">0{i + 1}</span> {group.category}
              </h3>
              <span className="rounded-md border border-line bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-muted">
                {group.items.length} {group.items.length === 1 ? "skill" : "skills"}
              </span>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {group.items.map((s) => (
                <SkillItem key={s.name} {...s} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
