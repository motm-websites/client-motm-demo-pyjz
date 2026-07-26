import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true, ...props }: GlassCardProps) {
  return (
    <div 
      className={cn(
        "relative rounded-2xl bg-[rgba(255,255,255,0.03)] backdrop-blur-xl border border-[rgba(6,182,212,0.12)] p-6 md:p-8 overflow-hidden",
        hoverEffect && "transition-all duration-500 hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(6,182,212,0.25)] hover:shadow-[0_8px_32px_rgba(6,182,212,0.1)]",
        className
      )}
      {...props}
    >
      {/* Subtle top glare */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      {children}
    </div>
  );
}