import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siteConfig } from "@/content/site";
import { profileContent } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { getPublishedProjects } from "@/content/projects";
import { ResumeActions } from "@/components/resume/ResumeActions";

export const metadata = {
  title: siteConfig.seo.resumeTitle,
  description: siteConfig.seo.resumeDescription,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "/resume",
    siteName: siteConfig.name,
    title: siteConfig.seo.resumeTitle,
    description: siteConfig.seo.resumeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.resumeTitle,
    description: siteConfig.seo.resumeDescription,
  },
};

export default function ResumePage() {
  const publishedProjects = getPublishedProjects();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--teal)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <ResumeActions
          pdfUrl={profileContent.resume.pdfUrl}
          pdfPendingNotice={profileContent.resume.pdfPendingNotice}
        />
      </div>

      <article className="surface-card print-surface rounded-2xl p-6 sm:p-10">
        <header className="border-b border-[var(--border)] pb-6">
          <h1 className="font-display text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="mt-1 text-lg font-semibold text-[var(--teal)]">
            {profileContent.hero.title} · React.js, Node.js, Express.js, MySQL
          </p>
          <div className="print-muted mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--text-muted)]">
            <span>{profileContent.hero.eyebrow}</span>
            <a href={`mailto:${siteConfig.email}`} className="hover:underline">
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              linkedin.com/in/vimal-malam
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              github.com/VimalMalam
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
            Professional Summary
          </h2>
          <p className="print-muted mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {profileContent.hero.summary}
          </p>
        </section>

        <section className="mt-7 print-avoid-break">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
            Technical Skills
          </h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <dt className="text-sm font-semibold text-[var(--text)]">
                  {group.category}
                </dt>
                <dd className="print-muted text-sm text-[var(--text-muted)]">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-7">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
            Work Experience
          </h2>
          <div className="mt-3 space-y-5">
            {profileContent.experience.map((job) => (
              <div key={job.id} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text)] sm:text-lg">
                    {job.role} | {job.company}, {job.location}
                  </h3>
                  <span className="print-muted font-mono text-xs text-[var(--text-muted)]">
                    {job.period}
                  </span>
                </div>
                <ul className="print-muted mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
            Projects
          </h2>
          <div className="mt-3 space-y-5">
            {publishedProjects.map((project) => (
              <div key={project.slug} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--text)]">
                    {project.title} – {project.subtitle}
                    {project.organization === "Excelsior Technologies"
                      ? ` | ${project.organization}`
                      : ""}
                  </h3>
                  <div className="no-print flex items-center gap-3 text-xs font-medium text-[var(--teal)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:underline"
                    >
                      Case study
                    </Link>
                    {project.links?.github ? (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
                <p className="print-muted mt-0.5 font-mono text-xs italic text-[var(--text-muted)]">
                  {project.stack.join(", ")}
                </p>
                <ul className="print-muted mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
                  {[
                    ...project.keyFeatures,
                    ...project.securityAndArchitecture.slice(0, 1),
                  ].map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 grid gap-6 sm:grid-cols-2 print-avoid-break">
          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
              Education
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {profileContent.education.map((edu) => (
                <li key={edu.id}>
                  <p className="font-semibold text-[var(--text)]">
                    {edu.degree}
                  </p>
                  <p className="print-muted text-[var(--text-muted)]">
                    {edu.institution}
                  </p>
                  <p className="print-muted font-mono text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[var(--teal)]">
              Certifications
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              {profileContent.certifications.map((cert) => (
                <li key={cert.id}>
                  <p className="font-semibold text-[var(--text)]">
                    {cert.title}
                  </p>
                  <p className="print-muted text-[var(--text-muted)]">
                    {cert.issuer}
                    {cert.issued ? ` · ${cert.issued}` : ""}
                  </p>
                  {cert.credentialId ? (
                    <p className="print-muted font-mono text-xs text-[var(--text-muted)]">
                      Credential ID: {cert.credentialId}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
}
