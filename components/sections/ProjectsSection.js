import { getPublishedProjects } from "@/content/projects";
import { ProjectShowcaseCard } from "@/components/ui/ProjectShowcaseCard";

export function ProjectsSection() {
  const publishedProjects = getPublishedProjects();

  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
            05 // Selected Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Production systems &amp; case studies
          </h2>
          <p className="mt-2 text-base text-[var(--text-muted)]">
            Each case study covers the architecture, engineering role, and
            decisions across the stack.
          </p>
        </div>

        <div className="space-y-8">
          {publishedProjects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
