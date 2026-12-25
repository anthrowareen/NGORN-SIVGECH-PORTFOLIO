import { useState } from "react";
import Section from "../layout/Section";
import { profile } from "../../data/profile";
import { site } from "../../data/site";

export default function About() {
  const [imgOk, setImgOk] = useState(true);
  return (
    <Section id="about" index="01" label="ABOUT" title={profile.statement}>
      <div className="space-y-6">
        <div className="grid gap-6 rounded-2xl border border-line bg-surface/95 p-6 sm:grid-cols-[auto_1fr] sm:items-start sm:p-7 md:bg-surface/80 md:backdrop-blur-md">
          {imgOk ? (
            <img
              src="/profile.JPG"
              alt={`Portrait of ${site.name}`}
              width="112"
              height="140"
              loading="lazy"
              onError={() => setImgOk(false)}
              className="h-36 w-28 rounded-xl border border-line object-cover shadow-sm"
            />
          ) : (
            <div
              aria-hidden="true"
              className="grid h-36 w-28 place-items-center rounded-xl border border-line bg-bg font-mono text-2xl text-accent"
            >
              NS
            </div>
          )}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Overview
            </p>
            <p className="max-w-prose text-base leading-relaxed text-fg/90 sm:text-lg">
              {profile.bio}
            </p>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-3">
          {profile.aboutHighlights.map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-line bg-surface/95 p-5 md:bg-surface/80 md:backdrop-blur-md"
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">
                {item.label}
              </dt>
              <dd className="mt-2 text-base font-semibold text-fg">
                {item.value}
              </dd>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.note}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
