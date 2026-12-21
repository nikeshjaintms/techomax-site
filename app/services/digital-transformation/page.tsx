import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import CTASection from "@/components/CTASection";
import ProcessTimeline from "@/components/ProcessTimeline";

export const metadata: Metadata = constructMetadata({
  title: "Digital Transformation Consulting | Techomax Solution",
  description:
    "Modernize legacy systems, migrate to the cloud, and re-engineer business processes with Techomax's expert digital transformation services.",
  canonicalUrl: "https://www.techomaxsolution.com/services/digital-transformation",
});

export default function DigitalTransformationPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-slate-50">
      {/* Hero */}
      <section className="section-spacing px-6 lg:px-12 relative overflow-hidden bg-slate-800 text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-800 to-slate-900" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/20 text-blue-300 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-400/20">
            Enterprise Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-6 leading-tight text-white">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Transformation</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Modernize legacy infrastructure, transition to cloud-native architectures, and empower your workforce with modern digital tools.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-spacing px-4 sm:px-6 lg:px-12 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 bg-purple-500/10 rounded-3xl blur-2xl transform -rotate-3" />
            <Image
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" 
              alt="Digital Transformation" 
              width={800}
              height={600}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="relative z-10 rounded-3xl shadow-2xl object-cover h-[280px] sm:h-[380px] md:h-[500px] w-full"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold font-heading text-slate-800 mb-6">Future-Proof Your Business</h2>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              We help established organizations navigate the complexities of digitalization. By assessing your current technology stack, we design a strategic roadmap to migrate, modernize, and scale securely.
            </p>
            <ul className="space-y-4">
              {[
                "Legacy System Modernization & Refactoring",
                "Cloud Migration Strategy (AWS & Azure)",
                "Enterprise Architecture Consulting",
                "API Integration & Microservices",
                "Data Strategy & Governance"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-semibold text-slate-700 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <CTASection />
    </div>
  );
}
