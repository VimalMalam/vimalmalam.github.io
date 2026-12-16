"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function CopyEmailButton({ email, className = "" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      trackEvent("email_copy", { source: "button" });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] ${className}`}
        aria-label={
          copied ? "Copied email to clipboard" : `Copy email: ${email}`
        }
      >
        {copied ? (
          <Check className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
        )}
        <span>{copied ? "Copied" : "Copy email"}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </div>
  );
}
