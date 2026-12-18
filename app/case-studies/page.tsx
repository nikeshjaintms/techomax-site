import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import NewCaseStudiesList from "@/components/case-studies/NewCaseStudiesList";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = constructMetadata({
  title: "Our Portfolio & Case Studies | Techomax Solution",
  description:
    "Explore our flagship ERP, CRM, mobile sales, fleet, pharmaceutical, solar, calibration, and travel management case studies engineered by Techomax Solution.",
  canonicalUrl: "https://www.techomaxsolution.com/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-white">
      {/* Executive Case Studies Hero */}
      <section className="py-16 md:py-24 px-6 lg:px-12 bg-[#F8FAFC] bg-blueprint-lines border-b border-[rgba(18,59,143,0.08)] relative overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[12%] w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.09]"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[12%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.08]"
          style={{ background: "radial-gradient(circle, #123B8F 0%, transparent 70%)" }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white text-[#123B8F] font-bold text-xs uppercase tracking-[0.18em] mb-6 border border-[rgba(18,59,143,0.14)] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
            Our Portfolio &amp; Case Studies
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-6 text-slate-900 leading-[1.1]">
            Explore Our <span className="text-blue-gradient">Innovative</span> Digital Solutions
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Discover how we partner with businesses across industries to engineer custom ERP &amp; CRM platforms, mobile applications, responsive websites, e-commerce stores, and UI/UX product designs.
          </p>
        </div>
      </section>

      <NewCaseStudiesList />
      <CTASection />
    </div>
  );
}
