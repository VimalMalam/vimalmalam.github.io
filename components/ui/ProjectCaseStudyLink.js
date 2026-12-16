"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ProjectCaseStudyLink({ slug, title }) {
  return (
    <Link
      href={`/projects/${slug}`}
      onClick={() =>
        trackEvent("project_link_click", { slug, target: "case_study" })
      }
      className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-4 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
    >
      <span>Read {title} case study</span>
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
