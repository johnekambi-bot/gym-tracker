import { cn } from "@/lib/utils";

/** Encadré d'avertissement (pages légales, alertes). */
export function Notice({
  className,
  tone = "warning",
  ...props
}: React.ComponentProps<"div"> & { tone?: "warning" | "info" }) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-[var(--radius)] border p-4 text-sm",
        tone === "warning"
          ? "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
          : "border-border bg-muted",
        className,
      )}
      {...props}
    />
  );
}
