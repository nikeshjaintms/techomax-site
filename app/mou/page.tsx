import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import MouShowcase from "@/components/MouShowcase";

export const metadata: Metadata = constructMetadata({
  title: "MOU | Academic & Institutional Partnerships - Techomax Solution",
  description:
    "Explore Techomax Solution's Memorandum of Understanding (MOU) partnerships with leading universities and polytechnic institutions across Gujarat, India.",
  canonicalUrl: "https://www.techomaxsolution.com/mou",
});

export default function MouPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans antialiased">
      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-36 lg:pt-40 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            Academic Partnerships
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
            Memorandum of{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Understanding
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
            Collaborating with leading universities and polytechnic institutions
            to bridge the gap between academic learning and enterprise software
            engineering.
          </p>
        </div>
      </section>

      {/* Interactive MOU Stack Showcase */}
      <MouShowcase />
    </div>
  );
}
