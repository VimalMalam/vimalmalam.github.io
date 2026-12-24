"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Copy } from "lucide-react";

export function CredentialIdBadge({ credentialId, title }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(credentialId);
      } else {
        const input = document.createElement("textarea");
        input.value = credentialId;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? "Credential ID copied" : "Copy credential ID"}
      aria-label={
        copied
          ? `Copied credential ID for ${title}`
          : `Copy credential ID ${credentialId} for ${title}`
      }
      className="group inline-flex max-w-full items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
    >
      <span className="truncate">
        <span className="opacity-70">ID:</span> {credentialId}
      </span>
      {copied ? (
        <Check
          className="h-3 w-3 shrink-0 text-[var(--teal)]"
          aria-hidden="true"
        />
      ) : (
        <Copy
          className="h-3 w-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${credentialId} copied` : ""}
      </span>
    </button>
  );
}
