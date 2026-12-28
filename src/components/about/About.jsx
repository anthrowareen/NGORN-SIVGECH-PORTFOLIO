import { useState } from "react";
import Section from "../layout/Section";
import { profile } from "../../data/profile";
import { site } from "../../data/site";

export default function About() {
  const [imgOk, setImgOk] = useState(true);
  return (
    <Section id="about" index="01" label="ABOUT" title={profile.statement}>
      <div className="space-y-6">
        <div className="glass-box grid gap-6 rounded-2xl p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-7">
          {imgOk ? (
            <div className="portrait-frame group mx-auto h-44 w-36 shrink-0 sm:mx-0">
              <div className="portrait-stage relative flex h-full w-full items-end justify-center pt-2.5">
                {/* Subtle architectural grid inside the studio backdrop */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />
                <img
                  src="/profile-avatar.png"
                  alt={`Portrait of ${site.name}`}
                  width="144"
                  height="176"
                  decoding="async"
                  onError={() => setImgOk(false)}
                  className="relative z-10 h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03] md:drop-shadow-[0_8px_16px_rgba(0,0,0,0.22)]"
                />
                {/* Soft bottom edge blend so shoulders seat naturally into the frame */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-linear-to-t from-black/20 to-transparent dark:from-black/45"
                />
              </div>
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="mx-auto grid h-44 w-36 shrink-0 place-items-center rounded-2xl border border-line bg-bg font-mono text-2xl text-accent sm:mx-0"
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
              className="glass-box min-w-0 rounded-xl p-5"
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
