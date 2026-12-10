import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tools = [
  {
    name: "Execution Pipeline",
    description: "Run normalization, tokenization, stopword removal, and stemming step-by-step.",
    href: "/dev/pipeline",
  },
  {
    name: "Smart Normalization",
    description: "Inspect homophone folding and Ethiopic character standardization.",
    href: "/dev/normalize",
  },
  {
    name: "Ge'ez ↔ SERA Transliteration",
    description: "Bidirectional Unicode transcription between Fidel and Latin SERA.",
    href: "/dev/transliterate",
  },
  {
    name: "Search & Term Indexer",
    description: "Evaluate document indexing, term weighting, and query matching.",
    href: "/dev/search",
  },
];

export default function LabLandingPage() {
  return (
    <div className="max-w-[760px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
      <section className="space-y-6 pb-14 border-b border-[var(--hairline)]">
        <h1 className="text-3xl sm:text-4xl font-semibold text-[var(--fg)] leading-tight flex flex-wrap items-baseline gap-x-3">
          <span className="font-loga font-light text-4xl sm:text-5xl">ፊደል</span>
          <span>Interactive Lab for Ethiopic NLP</span>
        </h1>

        <p className="text-base text-[var(--fg-secondary)] leading-relaxed max-w-xl">
          Inspect live request and response payloads, trace multi-stage Amharic pipelines, and test
          transliteration endpoints in one place.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/dev"
            className="group inline-flex items-center gap-2 min-h-10 px-5 py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all duration-150 ease-out active:scale-[0.97]"
          >
            <span>Open Developer Console</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/dev/pipeline"
            className="inline-flex items-center min-h-10 px-4 py-2.5 rounded-md border border-[var(--hairline)] text-sm font-medium text-[var(--fg)] hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-150 ease-out active:scale-[0.97]"
          >
            Try Pipeline
          </Link>
        </div>
      </section>

      <section className="pt-10">
        <h2 className="text-sm font-medium text-[var(--fg-secondary)] mb-4">
          Available Sandboxes
        </h2>

        <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group py-4 flex items-center justify-between gap-6 transition-colors duration-150 ease-out hover:bg-zinc-100/60 dark:hover:bg-zinc-900/40 -mx-3 px-3 rounded-md active:scale-[0.99]"
            >
              <div className="space-y-1 min-w-0">
                <div className="text-sm font-medium text-[var(--fg)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150">
                  {tool.name}
                </div>
                <p className="text-sm text-[var(--fg-secondary)] truncate">{tool.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 text-[var(--fg-tertiary)] group-hover:text-[var(--fg)] transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
