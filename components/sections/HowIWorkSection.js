import { profileContent } from "@/content/profile";

export function HowIWorkSection() {
  const { howIWork } = profileContent;

  return (
    <section
      id="how-i-work"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            05 // Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            How I work
          </h2>
          <p className="mt-2 text-base text-[var(--text-muted)]">
            A calm three-step engineering rhythm from requirements to verified
            production builds.
          </p>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {howIWork.map((item) => (
            <li key={item.step} className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-mono text-sm font-semibold text-[var(--amber)]">
                  {item.step}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {item.layer}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
