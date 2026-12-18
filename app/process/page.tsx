import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import ProcessTimeline from "@/components/ProcessTimeline";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = constructMetadata({
  title: "Our Development Process & Methodology | Techomax Solution",
  description:
    "Learn about Techomax's proven agile development process from discovery and design to development, testing, deployment, and ongoing support.",
  canonicalUrl: "https://www.techomaxsolution.com/process",
});

export default function ProcessPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-slate-50">
      {/* Premium Hero */}
      <section className="py-20 md:py-28 px-6 lg:px-12 relative overflow-hidden bg-slate-800 text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-800 to-slate-900" />
        </div>
        
        <div className="max-w-[1400px] mx-auto relative z-10 text-center max-w-4xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/20 text-blue-300 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-400/20">
            How We Work
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-6 text-white">
            Our Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#3CCBFF]">Methodology</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We follow a structured, agile approach to software engineering. Transparency, predictable timelines, and highest quality standards at every step.
          </p>
        </div>
      </section>

      <ProcessTimeline />
      <CTASection />
    </div>
  );
}
