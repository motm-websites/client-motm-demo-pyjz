import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { useForm } from "../forms/FormContext";

interface ComingSoonProps {
  pageName: string;
  description: string;
}

export default function ComingSoon({ pageName, description }: ComingSoonProps) {
  const { openForm } = useForm();

  return (
    <div className="min-h-screen bg-[#050B16] flex flex-col items-center justify-center relative overflow-hidden px-6 text-center pt-24">
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] animate-[pulse_8s_ease-in-out_infinite_reverse] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
      >
        <span className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-500 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 mb-6">
          Under Construction
        </span>
        
        <h1 className="font-space font-bold text-5xl md:text-7xl text-white mb-4">
          {pageName}
        </h1>
        
        <p className="text-2xl md:text-3xl font-space font-bold gradient-text mb-6">
          Coming Soon
        </p>
        
        <p className="text-slate-400 text-lg mb-12">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 active:scale-95 border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm h-11 px-6 text-sm">
            ← Back to Home
          </Link>
          <Button onClick={() => openForm("general")}>
            Get Notified
          </Button>
        </div>
      </motion.div>
    </div>
  );
}