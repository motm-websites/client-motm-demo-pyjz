import React from "react";
import { motion } from "framer-motion";
import { wordReveal } from "@/lib/animations";

export function StatementBand() {
  const text = "We don't give you a report. We give you [a working pipeline]. We don't consult from a distance. We [execute inside your market]. We don't promise leads. We build [the system that makes them inevitable].";
  
  // Parse text into words, treating bracketed sections as special tokens
  const tokens = text.split(/(\[.*?\])/).filter(Boolean);
  
  return (
    <section className="py-32 bg-[#080F1C] relative border-y border-white/5">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-8">
          WHY TEAMS PICK MOTM
        </span>
        
        <motion.div 
          className="font-space font-bold text-3xl md:text-4xl lg:text-5xl leading-[1.3] tracking-tight text-slate-300"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          }}
        >
          {tokens.map((token, i) => {
            if (token.startsWith("[") && token.endsWith("]")) {
              // Highlighted phrase
              const phrase = token.slice(1, -1);
              return (
                <motion.span key={i} variants={wordReveal} className="gradient-text inline-block mx-2">
                  {phrase}
                </motion.span>
              );
            } else {
              // Normal text, split into words
              const words = token.split(" ");
              return words.map((word, j) => (
                <motion.span key={`${i}-${j}`} variants={wordReveal} className="inline-block mr-2 last:mr-0">
                  {word}
                </motion.span>
              ));
            }
          })}
        </motion.div>
      </div>
    </section>
  );
}