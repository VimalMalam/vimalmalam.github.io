"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft } from "lucide-react";
import { siteConfig } from "@/content/site";
import { profileContent } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import { getPublishedProjects } from "@/content/projects";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const COMMANDS = ["help", "about", "skills", "projects", "resume", "contact", "clear"];

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];

  switch (cmd) {
    case "help":
      return [
        "Available commands: help, about, skills, projects, resume, contact, clear",
        "Tip: press Tab to autocomplete or ArrowUp / ArrowDown for command history.",
      ];
    case "about":
      return [
        `${siteConfig.name} — ${siteConfig.roleTitle} (${siteConfig.location})`,
        profileContent.hero.summary,
        `Education: ${profileContent.education
          .map((e) => `${e.degree} (${e.institution}, ${e.period})`)
          .join(" | ")}`,
        `Certification: ${profileContent.certifications
          .map((c) => `${c.title}, ${c.issuer}`)
          .join(", ")}`,
      ];
    case "skills":
      return skillGroups.map(
        (group) => `${group.category}: ${group.items.join(", ")}`
      );
    case "projects": {
      const published = getPublishedProjects();
      return published.map(
        (project) =>
          `${project.title} (/projects/${project.slug}) — ${project.stack.join(", ")}`
      );
    }
    case "resume":
      return [
        `Resume page: /resume (HTML resume + Print/Save as PDF)`,
        `Current role: ${profileContent.experience[0].role} @ ${profileContent.experience[0].company} (${profileContent.experience[0].period})`,
      ];
    case "contact":
      return [
        `Email: ${siteConfig.email}`,
        `GitHub: ${siteConfig.social.github}`,
        `LinkedIn: ${siteConfig.social.linkedin}`,
      ];
    default:
      return [`Unknown command "${cmd}". Type "help" for available commands.`];
  }
}

export default function InteractiveTerminal() {
  const router = useRouter();
  const { scrollToTarget } = useSmoothScroll();
  const inputRef = useRef(null);

  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [entries, setEntries] = useState([
    {
      id: "init",
      command: null,
      lines: [
        `${siteConfig.name} // portfolio terminal. Type "help" to explore.`,
      ],
    },
  ]);

  const execute = (rawCommand) => {
    const clean = rawCommand.trim();
    if (!clean) return;

    if (clean.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      setHistory((prev) => [clean, ...prev.slice(0, 19)]);
      setHistoryIdx(-1);
      return;
    }

    const lines = runCommand(clean);
    setEntries((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, command: clean, lines },
    ]);
    setHistory((prev) => [clean, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);
    setInput("");

    if (clean.toLowerCase() === "resume") {
      // Offer quick non-forced navigation hint; user can also type or click.
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMANDS.find((cmd) => cmd.startsWith(val));
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      {/* Terminal window header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--amber)]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--teal)]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/40" />
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          vimal@ahmedabad: ~
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--teal)]">
          LOCAL SESSION
        </span>
      </div>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
        {COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              execute(cmd);
              inputRef.current?.focus();
            }}
            className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--teal)] hover:text-[var(--text)]"
          >
            {cmd}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => router.push("/resume")}
            className="font-mono text-[var(--teal)] hover:underline"
          >
            Open /resume →
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget("contact")}
            className="font-mono text-[var(--amber)] hover:underline"
          >
            Jump #contact ↓
          </button>
        </div>
      </div>

      {/* Live output log */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
        className="max-h-72 min-h-[200px] space-y-3 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-5 sm:text-sm"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command ? (
              <p className="text-[var(--amber)]">
                <span className="text-[var(--teal)]">vimal@portfolio:~$</span>{" "}
                {entry.command}
              </p>
            ) : null}
            {entry.lines.map((line, i) => (
              <p key={i} className="text-[var(--text-muted)]">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg)]/50 px-4 py-3 sm:px-5"
      >
        <label htmlFor="portfolio-terminal-input" className="sr-only">
          Terminal command input
        </label>
        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-xs text-[var(--amber)] sm:text-sm"
        >
          vimal@portfolio:~$
        </span>
        <input
          ref={inputRef}
          id="portfolio-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="help"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--teal)] text-[var(--teal-text)] transition-opacity hover:opacity-90"
        >
          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
