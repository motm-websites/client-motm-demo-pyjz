import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/Timeline";
import { HOW_WE_WORK } from "@/data/company";

export function HowWeSolveIt() {
  return (
    <section id="how-we-solve-it" className="py-24 bg-[#050B16]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="OUR APPROACH"
          title="From Understanding to Predictable Pipeline"
          align="center"
          className="mb-16"
        />
        <Timeline steps={HOW_WE_WORK} />
      </div>
    </section>
  );
}