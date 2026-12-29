import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: (props) => (
    <h1
      className="mt-0 mb-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mt-10 mb-3 text-xl font-semibold tracking-tight sm:text-2xl"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="my-4 max-w-prose leading-7 text-neutral-700 dark:text-neutral-300"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="my-4 max-w-prose list-disc space-y-2 pl-6 marker:text-neutral-400 dark:marker:text-neutral-500"
      {...props}
    />
  ),
  li: (props) => <li className="pl-1" {...props} />,
  a: (props) => (
    <a
      className="rounded-sm font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:text-blue-300 dark:focus-visible:outline-blue-400"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 max-w-full overflow-x-auto rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm leading-6 dark:border-neutral-800 dark:bg-neutral-900 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-neutral-800"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-6 max-w-full overflow-x-auto">
      <table
        className="w-full max-w-prose border-collapse text-left text-sm"
        {...props}
      />
    </div>
  ),
  th: (props) => (
    <th
      className="text-foreground border-b border-neutral-300 py-2 pr-4 align-top font-semibold dark:border-neutral-700"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-neutral-200 py-2 pr-4 align-top text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
