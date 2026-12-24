"use client";

import Image from "next/image";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import { ProjectCaseStudyLink } from "@/components/ui/ProjectCaseStudyLink";

export function ProjectShowcaseCard({ project, index }) {
  return (
    <article className="surface-card rounded-2xl p-6 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--amber)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-0.5 font-mono text-xs text-[var(--teal)]">
              {project.organization}
            </span>
            {project.badge ? (
              <span className="rounded-full border border-[var(--amber)]/50 bg-[var(--amber)]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
                {project.badge}
              </span>
            ) : null}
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

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ProjectCaseStudyLink slug={project.slug} title={project.title} />
            {project.links?.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--teal)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-5">
          {project.permissionGranted && project.screenshots.length > 0 ? (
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
                Key highlights
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)]">
                {project.keyFeatures.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
