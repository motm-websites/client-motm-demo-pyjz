import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  pulseColor?: "amber" | "cyan";
  className?: string;
}

export function Badge({ children, pulseColor, className }: BadgeProps) {
  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium",
      "bg-white/5 border backdrop-blur-md",
      pulseColor === "amber" ? "border-amber-500/30 text-amber-100" : "border-cyan-500/30 text-cyan-100",
      className
    )}>
      {pulseColor && (
        <div className="relative flex h-2 w-2">
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            pulseColor === "amber" ? "bg-amber-400" : "bg-cyan-400"
          )}></span>
          <span className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            pulseColor === "amber" ? "bg-amber-500" : "bg-cyan-500"
          )}></span>
        </div>
      )}
      {children}
    </div>
  );
}