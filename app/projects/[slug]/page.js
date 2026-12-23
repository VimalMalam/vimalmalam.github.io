import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  getNextPublishedProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/content/projects";
import { siteConfig } from "@/content/site";
import { buildProjectBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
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
  const title = `${project.title} | ${siteConfig.name}`;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url,
      siteName: siteConfig.name,
      title,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const publishedProjects = getPublishedProjects();
  const currentIndex = publishedProjects.findIndex((p) => p.slug === slug);
  const nextProject = getNextPublishedProject(slug);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={buildProjectBreadcrumbJsonLd(project)} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--teal)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to projects</span>
        </Link>

        <span className="font-mono text-xs text-[var(--text-muted)]">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(publishedProjects.length).padStart(2, "0")}
        </span>
      </div>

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

      {/* Role & Stack Table */}
      <section aria-label="Role and stack summary" className="mt-8">
        <h2 className="font-display text-xl font-bold text-[var(--text)]">
          Role &amp; Stack
        </h2>
        <div className="surface-card mt-3 overflow-hidden rounded-2xl">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <th
                  scope="row"
                  className="w-36 px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--teal)] sm:w-48"
                >
                  Organization
                </th>
                <td className="px-5 py-3.5 text-[var(--text)]">
                  {project.organization || "Independent"}
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--teal)]"
                >
                  Timeline
                </th>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">
                  {project.timeline || "Production"}
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--teal)]"
                >
                  My Role
                </th>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">
                  {project.role}
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--teal)]"
                >
                  Stack Layers
                </th>
                <td className="px-5 py-3.5 capitalize text-[var(--text)]">
                  {project.layers.join(" · ")}
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-[var(--teal)]"
                >
                  Technologies
                </th>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">
                  {project.stack.join(", ")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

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

        {/* Next Project Navigation */}
        <section
          aria-label="Next project"
          className="border-t border-[var(--border)] pt-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--amber)]">
            Next Project
          </p>
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="surface-card group mt-3 flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--text)] group-hover:text-[var(--teal)]">
                  {nextProject.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {nextProject.subtitle}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[var(--teal)]"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div className="surface-card mt-3 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--text)]">
                  Additional case studies coming soon
                </h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Explore my full-stack skills, experience, or HTML resume next.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#projects"
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--border-strong)]"
                >
                  All projects
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2 text-sm font-semibold text-[var(--teal-text)] hover:opacity-90"
                >
                  <span>View resume</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
