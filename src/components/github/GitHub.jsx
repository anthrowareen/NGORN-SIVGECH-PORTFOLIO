import { ArrowUpRight } from "lucide-react";
import Section from "../layout/Section";
import GithubIcon from "../layout/GithubIcon";
import { site } from "../../data/site";

export default function GitHub() {
  const handle = site.github.replace(/^https?:\/\/github\.com\//, "@");

  return (
    <Section
      id="github"
      index="06"
      label="GITHUB"
      title="Code lives on GitHub."
    >
      <div className="rounded-2xl border border-line bg-surface/95 p-6 sm:p-8 md:bg-surface/80 md:backdrop-blur-md">
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-xs text-accent">
          <GithubIcon size={14} />
          <span>{handle}</span>
        </div>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-fg/85 sm:text-lg">
          Source code for my full-stack apps, coursework, experiments, and
          ongoing backend learning is public on GitHub.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <GithubIcon size={16} />
            View GitHub Profile
          </a>
          <a
            href={site.githubRepos}
            target="_blank"
            rel="noreferrer"
            className="btn bg-bg/60"
          >
            Browse Repositories
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </Section>
  );
}
