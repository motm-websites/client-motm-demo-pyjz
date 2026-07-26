import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: React.ReactNode[];
  direction?: "left" | "right";
  className?: string;
  itemClassName?: string;
}

export function Marquee({ items, direction = "left", className, itemClassName }: MarqueeProps) {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className={cn("flex overflow-hidden group w-full", className)}>
      <div 
        className={cn(
          "flex shrink-0 min-w-full",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        )}
      >
        {duplicatedItems.map((item, i) => (
          <div key={i} className={cn("shrink-0 px-4", itemClassName)}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}