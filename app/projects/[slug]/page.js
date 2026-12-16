import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectBySlug, getPublishedProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { GitHubIcon } from "@/components/ui/SocialIcons";

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Project Not Found | ${siteConfig.name}`,
    };
  }
  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--teal)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to projects</span>
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--amber)]">
          Case Study
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-[var(--text)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-lg text-[var(--text-muted)]">
          {project.subtitle}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--text)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            Problem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            My Role
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {project.role}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            How It Works
          </h2>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-[var(--text-muted)]">
            {project.howItWorks.map((step) => (
              <li key={step} className="flex items-start gap-3">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            Challenges
          </h2>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-[var(--text-muted)]">
            {project.challenges.map((challenge) => (
              <li key={challenge} className="flex items-start gap-3">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"
                  aria-hidden="true"
                />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[var(--text)]">
            Result
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            {project.result}
          </p>
        </section>

        {project.permissionGranted && project.screenshots.length > 0 ? (
          <section>
            <h2 className="font-display text-2xl font-bold text-[var(--text)]">
              Screenshots
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1200}
                    height={750}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="surface-card rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold text-[var(--text)]">
            Links &amp; Media
          </h2>
          {project.links.live || project.links.github ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-[var(--teal-text)]"
                >
                  <span>Live deployment</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-[var(--text)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub repository</span>
                </a>
              ) : null}
            </div>
          ) : (
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Text case study only — screenshots and external project links are
              pending permission and addition.
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
