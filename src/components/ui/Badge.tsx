import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 px-3 py-1 text-xs font-medium border border-rose-500/20",
        className
      )}
    >
      {children}
    </span>
  );
}
