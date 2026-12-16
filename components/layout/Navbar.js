"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function Navbar() {
  const { theme, reducedMotion, toggleTheme, toggleReducedMotion } =
    usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const openButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    openButtonRef.current?.focus();
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--teal)]"
          >
            {siteConfig.name}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              aria-label={
                reducedMotion ? "Enable motion effects" : "Reduce motion effects"
              }
              title={reducedMotion ? "Motion reduced" : "Reduce motion"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {reducedMotion ? (
                <Play className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {reducedMotion ? "Motion off" : "Reduce motion"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light theme" : "Dark theme"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              )}
            </button>

            <button
              ref={openButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-fullscreen-menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="no-print fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <span className="font-display text-lg font-bold text-[var(--text)]">
              {siteConfig.name}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Full-screen menu" className="my-auto py-8">
            <ul className="space-y-4">
              {siteConfig.navItems.map((item, idx) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-4 font-display text-2xl font-semibold text-[var(--text)] transition-colors hover:text-[var(--teal)] sm:text-3xl"
                  >
                    <span className="font-mono text-xs text-[var(--amber)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={siteConfig.email} />
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              {siteConfig.location}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
