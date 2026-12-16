import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            06 // Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Let&apos;s build something dependable
          </h2>
          <p className="mt-2 text-base text-[var(--text-muted)]">
            Open to Full Stack Developer roles and engineering collaborations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Direct email
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-2 inline-flex items-center gap-2.5 text-lg font-semibold text-[var(--teal)] hover:underline"
                >
                  <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
                <div className="mt-3">
                  <CopyEmailButton email={siteConfig.email} />
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Location
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-[var(--text)]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--teal)]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location}</span>
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border)] pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Static form layout in Phase 1 — interactive Resend delivery is
              scheduled for Phase 4. Direct email above works right now.
            </p>

            <form
              action={`mailto:${siteConfig.email}`}
              method="GET"
              className="mt-6 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="body"
                  rows={4}
                  required
                  placeholder="Share details about your project or opportunity..."
                  className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
                >
                  Send via email app
                </button>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  To: {siteConfig.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
