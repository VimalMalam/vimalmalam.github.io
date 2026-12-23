import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: `Message Sent | ${siteConfig.name}`,
  description: "Contact submission confirmation.",
  alternates: {
    canonical: "/contact/success",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ContactSuccessPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start px-4 py-20 sm:px-6 lg:px-8">
      <div className="surface-card w-full rounded-2xl p-8">
        <CheckCircle2
          className="h-10 w-10 text-[var(--teal)]"
          aria-hidden="true"
        />
        <h1 className="mt-4 font-display text-3xl font-bold text-[var(--text)]">
          Thank you for reaching out
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
          Your message has been received. You can also reach me directly at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-[var(--teal)] hover:underline"
          >
            {siteConfig.email}
          </a>
          .
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
          >
            Back to home
          </Link>
          <Link
            href="/#projects"
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
          >
            View projects
          </Link>
        </div>
      </div>
    </section>
  );
}
