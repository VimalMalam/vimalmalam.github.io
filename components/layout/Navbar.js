"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { IstClock } from "@/components/ui/IstClock";

export function Navbar() {
  const pathname = usePathname();
  const { theme, reducedMotion, toggleTheme, toggleReducedMotion } =
    usePreferences();
  const { scrollToTarget } = useSmoothScroll();

  const [menuOpen, setMenuOpen] = useState(false);
  const openButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const menuPanelRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    let ctx = null;
    if (!reducedMotion && menuPanelRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          menuPanelRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: "power2.out" }
        );
        gsap.fromTo(
          ".fullscreen-menu-item",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.035,
            duration: 0.26,
            ease: "power2.out",
          }
        );
      }, menuPanelRef);
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        openButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      ctx?.revert();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, reducedMotion]);

  const closeMenu = () => {
    setMenuOpen(false);
    openButtonRef.current?.focus();
  };

  const handleLinkClick = (e, href) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      scrollToTarget(href);
    }
  };

  const quickLinks = [
    { label: "Projects", href: "/#projects" },
    { label: "Stack", href: "/#stack-explained" },
    { label: "Skills", href: "/#skills" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-[var(--text)] hover:text-[var(--teal)]"
          >
            {siteConfig.name}
          </Link>

          <nav
            aria-label="Quick navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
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
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]"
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
              aria-controls="fullscreen-index-menu"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs uppercase tracking-wider text-[var(--text)] hover:border-[var(--border-strong)]"
            >
              <span className="hidden sm:inline">Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="fullscreen-index-menu"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation index"
          className="no-print fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg)] px-5 py-5 sm:px-8 sm:py-6"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[var(--border)] pb-4">
            <span className="font-display text-lg font-bold text-[var(--text)]">
              {siteConfig.name}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 font-mono text-xs uppercase tracking-wider text-[var(--text)] hover:border-[var(--border-strong)]"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Full-screen index menu"
            className="mx-auto my-auto w-full max-w-6xl py-8"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              Index
            </p>
            <ul className="grid gap-x-10 gap-y-2 border-t border-[var(--border)] sm:grid-cols-2">
              {siteConfig.navItems.map((item, idx) => {
                const isActive =
                  item.href === "/resume"
                    ? pathname === "/resume"
                    : item.href === "/#projects" &&
                        pathname.startsWith("/projects")
                      ? true
                      : pathname === "/" && item.href === "/#home";

                return (
                  <li
                    key={item.href}
                    className="fullscreen-menu-item border-b border-[var(--border)]"
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`group flex items-baseline gap-4 py-4 font-display text-2xl font-extrabold uppercase tracking-tight transition-colors sm:py-5 sm:text-4xl ${
                        isActive
                          ? "border-l-2 border-[var(--amber)] pl-4 text-[var(--teal)]"
                          : "text-[var(--text)] hover:text-[var(--teal)]"
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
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
            <IstClock />
          </div>
        </div>
      ) : null}
    </>
  );
}
