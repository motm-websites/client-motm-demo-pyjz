import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Factory, TrendingDown, PhoneOff, Compass, Eye } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TARGET_CUSTOMERS } from "@/data/company";
import { GlassCard } from "@/components/ui/GlassCard";

const ICONS = [Factory, TrendingDown, PhoneOff, Compass, Eye];

function TiltCard({ title, Icon }: { title: string; Icon: React.ElementType }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 100, mass: 1 };
  const mouseXSpring = useSpring(x, springConfig);
  const mouseYSpring = useSpring(y, springConfig);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className="h-full"
    >
      <GlassCard className="h-full flex flex-col items-start p-8 group relative overflow-hidden bg-black/40 border-white/5 transition-all duration-300 hover:border-cyan-500/30 hover:bg-white/5" hoverEffect={false}>
        {/* Subtle glow that follows roughly */}
        <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/0 via-cyan-500/0 to-blue-600/0 group-hover:from-cyan-500/5 group-hover:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        <h3 className="text-lg md:text-xl font-medium text-white leading-snug group-hover:text-cyan-50 transition-colors">
          {title}
        </h3>
      </GlassCard>
    </motion.div>
  );
}

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="py-24 bg-[#080F1C] relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="WHO WE HELP"
          title="Built for Industrial & Engineering Businesses"
          subtitle="If your business sells complex B2B products or services, we understand your sales challenge."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TARGET_CUSTOMERS.map((customer, i) => (
            <TiltCard key={i} title={customer} Icon={ICONS[i % ICONS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}