import { skillGroups } from "@/content/skills";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            03 // Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Core capabilities across the stack
          </h2>
          <p className="mt-2 text-base text-[var(--text-muted)]">
            Technologies mapped directly to the Interface, API, Data, and
            Notifications layers.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              id={group.id}
              className="surface-card rounded-2xl p-6"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--amber)]">
                {group.layerLabel}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text)]">
                {group.category}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
