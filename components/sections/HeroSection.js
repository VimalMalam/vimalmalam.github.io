import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { profileContent } from "@/content/profile";
import { StackStaticPreview } from "@/components/stack/StackStaticPreview";

export function HeroSection() {
  const { hero } = profileContent;

  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--teal)]">
            {hero.eyebrow}
          </p>

          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-[var(--text)] sm:text-6xl xl:text-7xl">
            {hero.name}
          </h1>

          <p className="mt-4 font-display text-2xl font-semibold text-[var(--teal)] sm:text-3xl">
            {hero.title}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-5 py-3 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
            >
              <FileText className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <StackStaticPreview />
        </div>
      </div>
    </section>
  );
}
