import { cn } from "@/lib/utils";

type DemoHintDirection = "left" | "right" | "up" | "down";

const arrowDirectionClasses: Record<DemoHintDirection, string> = {
  up: "",
  left: "-rotate-[51deg]",
  right: "rotate-[129deg]",
  down: "-rotate-[141deg]",
};

export function DemoHint({
  children,
  direction = "up",
  className,
}: {
  children: React.ReactNode;
  direction?: DemoHintDirection;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "not-prose flex max-w-xs items-start gap-2 text-neutral-500 dark:text-neutral-400",
        className
      )}
    >
      <svg
        viewBox="0 0 67.41880747461255 80.52693906386594"
        fill="none"
        aria-hidden="true"
        className={cn(
          "h-12 w-10 shrink-0 text-neutral-400 dark:text-neutral-500",
          arrowDirectionClasses[direction]
        )}
      >
        <g
          transform="translate(57.486650306076626 69.36825659607712)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-0.07 1.16 C-1.29 -5.25, 0.88 -28.12, -6.85 -37.89 C-14.57 -47.66, -39.92 -54.21, -46.41 -57.48 M-1.56 0.72 C-2.88 -6.1, 0.47 -29.75, -7.18 -39.77 C-14.84 -49.78, -41.1 -56.06, -47.49 -59.37" />
          <path d="M-26.11 -60.02 C-31.45 -57.88, -39.88 -60.58, -47.49 -59.37 M-26.11 -60.02 C-33.44 -59.82, -42.17 -59.32, -47.49 -59.37" />
          <path d="M-31.87 -44.77 C-35.32 -47.81, -41.79 -55.7, -47.49 -59.37 M-31.87 -44.77 C-37.06 -50.28, -43.65 -55.47, -47.49 -59.37" />
        </g>
      </svg>
      <p className="font-caveat -rotate-1 text-xl leading-6 sm:text-2xl sm:leading-7">
        {children}
      </p>
    </div>
  );
}
