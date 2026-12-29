import { RefreshIcon } from "@/components/svgs/svgs";
import { cn } from "@/lib/utils";

type ReplayButtonProps = {
  onReplay: () => void;
  ariaLabel: string;
  text?: string;
  className?: string;
};

export function ReplayButton({
  onReplay,
  ariaLabel,
  text,
  className,
}: ReplayButtonProps) {
  const showText = Boolean(text);

  return (
    <button
      type="button"
      onClick={onReplay}
      aria-label={showText ? undefined : ariaLabel}
      title={showText ? undefined : ariaLabel}
      className={cn(
        "shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
        showText
          ? "group inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
          : "rounded-md p-1 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700",
        className
      )}
    >
      <RefreshIcon
        className={
          showText
            ? "h-3.5 w-3.5 text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-neutral-100"
            : undefined
        }
      />
      {showText && <span>{text}</span>}
    </button>
  );
}
