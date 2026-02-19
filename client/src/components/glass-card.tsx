import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-md overflow-visible",
        "bg-white/10 dark:bg-white/5",
        "backdrop-blur-xl",
        "border border-white/20 dark:border-white/10",
        "shadow-[0_8px_32px_rgba(139,92,246,0.08)]",
        "dark:shadow-[0_8px_32px_rgba(139,92,246,0.15)]",
        className
      )}
    >
      {children}
    </div>
  );
}
