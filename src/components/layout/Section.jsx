import useReveal from "../../hooks/useReveal";

export default function Section({
  id,
  index,
  label,
  title,
  wide = false,
  children,
}) {
  const ref = useReveal();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-line py-20 md:py-28"
    >
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <header className={wide ? "min-w-0 lg:col-span-12" : "min-w-0 lg:col-span-4"}>
            <p className="font-mono text-xs tracking-widest text-accent">
              {index} / {label}
            </p>
            <h2
              id={`${id}-title`}
              className={`mt-3 wrap-break-word text-3xl font-semibold uppercase leading-[1.08] tracking-tight sm:text-4xl xl:text-[2.75rem] ${wide ? "max-w-2xl" : ""}`}
            >
              {title}
            </h2>
          </header>
          <div className={wide ? "min-w-0 lg:col-span-12" : "min-w-0 lg:col-span-8"}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
