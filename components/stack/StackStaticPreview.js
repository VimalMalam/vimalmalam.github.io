import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { stackLayers } from "@/content/skills";

/**
 * Architectural static representation of "The Stack".
 * Renders immediately in server HTML and serves as the fallback
 * for Phase 3's lazy-loaded 3D R3F canvas.
 */
export function StackStaticPreview() {
  return (
    <aside
      aria-label="Full-stack application architecture: The Stack"
      className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--teal)]">
            Architecture // The Stack
          </p>
          <p className="mt-0.5 text-sm text-[var(--text-muted)]">
            Four connected layers of a production web app
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--amber)]">
          <span
            className="h-2 w-2 rounded-full bg-[var(--amber)]"
            aria-hidden="true"
          />
          Request flow
        </span>
      </div>

      <ol className="relative space-y-3">
        {stackLayers.map((layer, index) => (
          <li key={layer.id} className="relative">
            <Link
              href={`/#${layer.targetId}`}
              className="glass-layer group block rounded-xl p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                      {layer.index}
                    </span>
                    <h2 className="font-display text-lg font-semibold text-[var(--text)]">
                      {layer.name}
                    </h2>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-xs text-[var(--teal)]">
                      {layer.tech}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                    {layer.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--teal)]"
                  aria-hidden="true"
                />
              </div>
            </Link>

            {index < stackLayers.length - 1 ? (
              <div
                className="flex items-center justify-center py-0.5 text-[var(--amber)]"
                aria-hidden="true"
              >
                <ArrowDown className="h-3.5 w-3.5 opacity-80" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </aside>
  );
}
