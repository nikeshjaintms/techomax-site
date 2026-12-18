"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import ParticleNetwork from "@/components/ui/ParticleNetwork";
import { INDUSTRIES } from "@/data/industries";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export default function IndustriesHero() {
  const shippedProjectCount = PORTFOLIO_ITEMS.length;
  const industryCount = INDUSTRIES.length;
  const projectBackedCount = INDUSTRIES.filter((i) => i.projectIds.length > 0).length;

  return (
    <section className="bg-[#040B16] pt-14 pb-16 lg:pt-24 lg:pb-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden flex items-center min-h-[500px] xl:min-h-[600px]">
      {/* Deep Space Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <ParticleNetwork />

      <div className="max-w-[1360px] w-full mx-auto relative z-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Breadcrumbs */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-sm md:text-base font-medium mb-8 bg-slate-900/60 border border-slate-700/50 backdrop-blur-md px-5 py-2 rounded-full shadow-lg">
            <Link
              href="/"
              className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 transition-all"
            >
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-white">Industries</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.08] tracking-tight font-heading">
            Industries{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              We Serve
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-3xl leading-relaxed mb-10">
            We partner with businesses across different industries to create
            innovative digital experiences, powerful applications, and scalable
            technology solutions that help them grow.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#industry-projects"
              className="btn-primary-luxury group"
            >
              <Layers size={18} />
              <span>Explore Projects by Industry</span>
            </a>

            <Link
              href="/contact"
              className="btn-ghost-white group"
            >
              <span>Discuss Your Project</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Domain Proof Summary */}
          <div className="grid grid-cols-3 gap-4 sm:gap-12 pt-8 border-t border-white/10 w-full max-w-2xl">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-heading mb-1">
                {industryCount}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                Focused Sectors
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-heading mb-1">
                {projectBackedCount}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                Domains with Live Work
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-heading mb-1">
                {shippedProjectCount}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                Published Case Studies
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
