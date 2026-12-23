import Link from "next/link";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: `Page Not Found | ${siteConfig.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="surface-card rounded-2xl p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--amber)]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-[var(--text)]">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          The route you requested does not exist or has moved. Use the links
          below to explore my work and resume.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
          >
            Go home
          </Link>
          <Link
            href="/#projects"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            View projects
          </Link>
          <Link
            href="/resume"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            Resume
          </Link>
        </div>
      </div>
    </section>
  );
}
