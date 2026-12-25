import { ArrowRight, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { site } from "../../data/site";
import DeveloperTerminal from "./DeveloperTerminal";
import GithubIcon from "../layout/GithubIcon";

const HERO_STREAMS = [
  {
    d: "M-80,140 C220,40 420,310 740,180 C960,90 1160,210 1480,110",
    color: "var(--beam-1)",
    duration: "6.4s",
    delay: "0s",
  },
  {
    d: "M-80,320 C260,210 490,460 820,310 C1060,200 1220,360 1480,260",
    color: "var(--beam-2)",
    duration: "7.8s",
    delay: "-2.3s",
  },
  {
    d: "M-80,520 C240,420 520,620 860,470 C1080,375 1240,510 1480,430",
    color: "var(--beam-1)",
    duration: "8.6s",
    delay: "-4.7s",
  },
  {
    d: "M180,-60 C340,210 620,320 790,760",
    color: "var(--beam-3)",
    duration: "7.2s",
    delay: "-1.6s",
  },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      {/* Sweeping infinite curved light streams behind the Hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1400 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <defs>
          <filter id="hero-stream-glow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {HERO_STREAMS.map((s, i) => (
          <g key={i}>
            <path
              d={s.d}
              fill="none"
              stroke="var(--grid-line)"
              strokeWidth="1.2"
            />
            <path
              d={s.d}
              fill="none"
              stroke={s.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              filter="url(#hero-stream-glow)"
              className="hero-stream-path"
              style={{
                animationDuration: s.duration,
                animationDelay: s.delay,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Luminous horizon accent line at top of Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--beam-1), var(--beam-2), transparent)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-1.5 md:bg-surface/80 md:backdrop-blur-md">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            <span className="truncate font-mono text-[11px] font-medium tracking-wide text-fg sm:text-xs">
              {profile.availability}
            </span>
          </div>

          <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
            {profile.eyebrow}
          </p>

          <h1 id="hero-title" className="mt-4 wrap-break-word text-[1.95rem] font-semibold uppercase leading-[1.04] tracking-tighter min-[380px]:text-[2.35rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]">
            Building software.<br /><span className="text-muted">Learning continuously.</span>
          </h1>

          <p className="mt-6 text-lg font-semibold tracking-tight">{site.name}</p>
          <p className="text-sm text-muted">{profile.role} · {profile.school}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">View Projects<ArrowRight size={16} /></a>
            <a href={site.cv} download className="btn bg-surface/95 md:bg-surface/80 md:backdrop-blur-sm"><Download size={16} />Download CV</a>
            <a href={site.github} target="_blank" rel="noreferrer" className="btn border-transparent bg-surface/80 text-muted hover:text-fg md:bg-surface/50 md:backdrop-blur-sm"><GithubIcon size={16} />GitHub</a>
          </div>

          {/* Quick-glance summary strip for fast reviewer scanning */}
          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-line bg-surface/95 px-4 py-3 md:bg-surface/75 md:backdrop-blur-md"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 wrap-break-word text-sm font-medium text-fg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 lg:col-span-5"><DeveloperTerminal /></div>
      </div>
    </section>
  );
}
