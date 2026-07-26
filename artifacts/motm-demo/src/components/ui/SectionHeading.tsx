import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left", className }: SectionHeadingProps) {
  return (
    <motion.div 
      variants={fadeUp}
      className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center mx-auto" : "items-start", className)}
    >
      <span className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-500 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
        {eyebrow}
      </span>
      <h2 className="font-space font-bold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}