"use client";

import { Download, Printer } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ResumeActions({ pdfUrl, pdfPendingNotice }) {
  const handlePrint = () => {
    trackEvent("resume_download", { format: "print" });
    window.print();
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>Print / Save as PDF</span>
      </button>

      {pdfUrl ? (
        <a
          href={pdfUrl}
          download
          onClick={() => trackEvent("resume_download", { format: "pdf" })}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
        >
          <Download className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
      ) : (
        <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-muted)]">
          {pdfPendingNotice}
        </span>
      )}
    </div>
  );
}
