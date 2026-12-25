import Section from "../layout/Section";
import { learning } from "../../data/learning";

export default function LearningRoadmap() {
  return (
    <Section
      id="learning"
      index="05"
      label="LEARNING"
      title="Currently learning"
      wide
    >
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learning.map((s, i) => (
          <li
            key={s.title}
            className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-colors md:backdrop-blur-md ${
              s.current
                ? "border-accent bg-surface/95 shadow-lg shadow-emerald-500/10 md:bg-surface/90"
                : "border-line bg-surface/95 hover:border-accent/50 md:bg-surface/80"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-lg border font-mono text-xs font-semibold ${
                    s.current
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-line bg-bg/70 text-muted"
                  }`}
                >
                  0{i + 1}
                </span>
                {s.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    Current focus
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-fg">
                {s.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {s.note}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
