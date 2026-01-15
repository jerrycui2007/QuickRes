import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  className?: string;
  size?: "sm" | "default" | "lg";
}

export function LoadingSpinner({ className, size = "default" }: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-100",
        {
          "h-4 w-4": size === "sm",
          "h-6 w-6": size === "default",
          "h-10 w-10": size === "lg",
        },
        className
      )}
    />
  );
}
