import Image from "next/image";
import { getPublishedProjects } from "@/content/projects";
import { ProjectCaseStudyLink } from "@/components/ui/ProjectCaseStudyLink";

export function ProjectsSection() {
  const publishedProjects = getPublishedProjects();

  return (
    <section
      id="projects"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            04 // Selected Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Production systems &amp; case studies
          </h2>
          <p className="mt-2 text-base text-[var(--text-muted)]">
            Each case study covers the architecture, engineering role, and
            decisions across the stack.
          </p>
        </div>

        <div className="space-y-6">
          {publishedProjects.map((project, index) => (
            <article
              key={project.slug}
              className="surface-card rounded-2xl p-6 sm:p-8 lg:sticky lg:top-24"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-0.5 font-mono text-xs text-[var(--teal)]">
                      {project.permissionGranted &&
                      project.screenshots.length > 0
                        ? "Case study"
                        : "Text case study"}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--teal)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <ProjectCaseStudyLink
                      slug={project.slug}
                      title={project.title}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  {project.permissionGranted &&
                  project.screenshots.length > 0 ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                      <Image
                        src={project.screenshots[0].src}
                        alt={project.screenshots[0].alt}
                        width={1200}
                        height={750}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--teal)]">
                        Architecture highlights
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)]">
                        {project.howItWorks.slice(0, 3).map((step) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"
                              aria-hidden="true"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
