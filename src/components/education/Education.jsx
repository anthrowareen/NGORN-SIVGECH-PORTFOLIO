import Section from "../layout/Section";
import { education } from "../../data/education";

export default function Education() {
  return (
    <Section id="education" index="04" label="EDUCATION" title="Academic path">
      <ol className="relative ml-2 space-y-5 border-l border-line pl-7">
        {education.map((e) => (
          <li key={e.year} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] top-6 h-3 w-3 rounded-full border-2 border-bg ${
                e.current ? "bg-accent ring-4 ring-accent/20" : "bg-muted"
              }`}
            />
            <div className="rounded-2xl border border-line bg-surface/95 p-5 sm:p-6 md:bg-surface/80 md:backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-medium text-accent">
                  {e.period || e.year}
                </p>
                {e.current && (
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                {e.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-fg/80">{e.place}</p>
              {e.note && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {e.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
