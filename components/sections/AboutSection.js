import { Award, Code2, ExternalLink, GraduationCap } from "lucide-react";
import { profileContent } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { TiltPortraitCard } from "@/components/ui/TiltPortraitCard";
import { CredentialIdBadge } from "@/components/ui/CredentialIdBadge";

function IssuerMark({ mark, issuer }) {
  if (mark === "anthropic") {
    return (
      <div
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/80 font-display text-xs font-bold tracking-tight text-[var(--text)]"
        title={issuer}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[var(--teal)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5.5 19L10 5h1.5l4.5 14" />
          <path d="M7.2 14.5h7" />
          <path d="M16 5l3 14" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/80 text-[var(--amber)]"
      title={issuer}
    >
      <Code2 className="h-4 w-4" />
    </div>
  );
}

export function AboutSection() {
  const { about, education, certifications } = profileContent;
  const quickFacts = [
    { label: "Experience", value: "1+ Year", detail: "Excelsior Tech" },
    { label: "Internship", value: "4 Months", detail: "TechRover" },
    { label: "Core Stack", value: "React · Node", detail: "Express · MySQL" },
    {
      label: "Certifications",
      value: `${certifications.length} Issued`,
      detail: "Anthropic · fCC",
    },
  ];

  return (
    <section
      id="about"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            02 // {about.heading}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            {about.subheading}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <TiltPortraitCard
              photo={about.photo}
              location={siteConfig.location}
            />
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Verified quick-facts strip */}
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="surface-card rounded-xl px-3.5 py-3 transition-colors hover:border-[var(--border-strong)]"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold leading-tight text-[var(--text)]">
                    {fact.value}
                  </dd>
                  <p className="mt-0.5 text-xs text-[var(--teal)]">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </dl>

            {/* Balanced Education & Certifications cards */}
            <div className="grid items-stretch gap-5 md:grid-cols-2">
              <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/80 text-[var(--teal)]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                      Education
                    </h3>
                  </div>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {String(education.length).padStart(2, "0")}
                  </span>
                </div>

                <ol className="relative mt-5 space-y-5">
                  {education.map((item, idx) => {
                    const isPursuing = item.status === "Pursuing";
                    const isLast = idx === education.length - 1;
                    return (
                      <li key={item.id} className="relative pl-6">
                        {!isLast ? (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-[26px] left-[5px] top-[17px] w-px bg-[var(--border)]"
                          />
                        ) : null}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                            isPursuing
                              ? "border-[var(--amber)] bg-[var(--amber)]/30"
                              : "border-[var(--teal)] bg-[var(--surface)]"
                          }`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <p className="font-display text-[0.95rem] font-semibold text-[var(--text)]">
                            {item.degree}
                          </p>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                              isPursuing
                                ? "border-[var(--amber)]/40 bg-[var(--amber)]/10 text-[var(--amber)]"
                                : "border-[var(--border)] bg-[var(--bg)]/60 text-[var(--text-muted)]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm leading-snug text-[var(--text-muted)]">
                          {item.institution}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[var(--teal)]">
                          {item.period}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="surface-card flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/80 text-[var(--teal)]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                      Certifications
                    </h3>
                  </div>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {String(certifications.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-4 flex-1 divide-y divide-[var(--border)]">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-start gap-3 py-3.5 first:pt-1 last:pb-0"
                    >
                      <IssuerMark
                        mark={cert.issuerMark}
                        issuer={cert.issuer}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-0.5">
                          <p className="font-display text-[0.95rem] font-semibold leading-snug text-[var(--text)]">
                            {cert.title}
                          </p>
                          {cert.credentialUrl ? (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--teal)] hover:underline"
                            >
                              <span>Verify</span>
                              <ExternalLink
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>

                        <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                          {cert.issuer}
                          {cert.issued ? (
                            <>
                              <span className="mx-1.5 opacity-50">·</span>
                              <span className="font-mono text-xs text-[var(--amber)]">
                                {cert.issued}
                              </span>
                            </>
                          ) : null}
                        </p>

                        <div className="mt-2 flex flex-col items-start gap-1.5">
                          {cert.credentialId ? (
                            <CredentialIdBadge
                              credentialId={cert.credentialId}
                              title={cert.title}
                            />
                          ) : null}
                          {cert.skills?.length ? (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {cert.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
