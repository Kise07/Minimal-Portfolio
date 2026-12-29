import Link from "next/link";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";

import { ModeToggle } from "@/components/ui/theme-toggle";

export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl min-w-0 px-4 py-12">
      <header className="mb-10 flex items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <nav aria-label="Case study navigation">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:border-neutral-300 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-neutral-100"
          >
            <span
              aria-hidden="true"
              className="grid size-5 place-items-center rounded-full bg-neutral-200 transition-transform group-hover:-translate-x-0.5 dark:bg-neutral-800"
            >
              <IconArrowLeft className="size-3.5" stroke={2} />
            </span>
            Back to portfolio
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-xs font-medium tracking-wider text-neutral-500 uppercase sm:inline dark:text-neutral-400">
            Case study
          </span>
          <ModeToggle className="size-8" />
        </div>
      </header>

      {children}

      <footer className="mt-16 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
              More work
            </p>
            <p className="mt-1 max-w-prose text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              See the rest of my projects and UI experiments.
            </p>
          </div>
          <Link
            href="/"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:w-auto dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:focus-visible:outline-neutral-100"
          >
            View full portfolio
            <IconArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              stroke={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}
