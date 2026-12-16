import { profileContent } from "@/content/profile";

export function ExperienceSection() {
  const { experience } = profileContent;

  return (
    <section
      id="experience"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            02 // Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Production work &amp; internships
          </h2>
        </div>

        <ol className="space-y-6">
          {experience.map((job) => (
            <li
              key={job.id}
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[var(--teal)]">
                    {job.company}
                    {job.location ? ` · ${job.location}` : ""}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--amber)]">
                  {job.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
