import { cn } from "@/lib/utils";

export function Container({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "prose" }) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6",
        size === "prose" ? "max-w-[72ch]" : "max-w-6xl",
        className,
      )}
      {...props}
    />
  );
}
