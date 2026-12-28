const STATUS_STYLES = {
  "Daily Use": {
    short: "Daily Use",
    dot: "bg-emerald-500 dark:bg-emerald-400",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  "Project Experience": {
    short: "Project",
    dot: "bg-emerald-500 dark:bg-emerald-400",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  "Academic Experience": {
    short: "Academic",
    dot: "bg-sky-500 dark:bg-sky-400",
    pill: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  "Currently Learning": {
    short: "Learning",
    dot: "bg-amber-500 dark:bg-amber-400",
    pill: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
};

export default function SkillItem({ name, status }) {
  const tone = STATUS_STYLES[status] || {
    short: status,
    dot: "bg-muted",
    pill: "border-line bg-bg/60 text-muted",
  };

  return (
    <li className="group flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-xl border border-line/75 bg-surface/45 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent sm:px-4">
      <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-fg">
        <span
          aria-hidden="true"
          className={`h-2 w-2 shrink-0 rounded-full ${tone.dot}`}
        />
        <span className="truncate">{name}</span>
      </span>
      <span
        title={status}
        className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-tight ${tone.pill}`}
      >
        {tone.short}
      </span>
    </li>
  );
}
