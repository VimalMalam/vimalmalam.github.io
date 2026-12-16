import Link from "next/link";
import { siteConfig } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--surface)]/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[var(--text)]">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {siteConfig.roleTitle} in {siteConfig.location}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-2 inline-block text-sm font-medium text-[var(--teal)] hover:underline"
          >
            {siteConfig.email}
          </a>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--border)] py-4">
        <p className="mx-auto max-w-6xl px-4 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          &copy; {year} {siteConfig.name}. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
