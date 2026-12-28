import { ArrowRight, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { site } from "../../data/site";
import DeveloperTerminal from "./DeveloperTerminal";
import GithubIcon from "../layout/GithubIcon";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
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
            <a href={site.cv} download className="btn bg-surface"><Download size={16} />Download CV</a>
            <a href={site.github} target="_blank" rel="noreferrer" className="btn border-transparent text-muted hover:text-fg"><GithubIcon size={16} />GitHub</a>
          </div>

          {/* Quick-glance summary strip for fast reviewer scanning */}
          <dl className="mt-10 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-line bg-surface px-4 py-3"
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
