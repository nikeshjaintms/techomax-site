"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES, getIndustryProjects } from "@/data/industries";
import SectionTitle from "@/components/common/SectionTitle";
import IndustryIcon from "@/components/industries/IndustryIcon";

export default function HomeIndustriesSection() {
  const featuredIndustries = INDUSTRIES.filter((item) => item.featured).slice(
    0,
    6
  );

  return (
    <section className="section-spacing px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] bg-blueprint-lines relative overflow-hidden border-t border-[rgba(18,59,143,0.06)]">
      {/* Subtle Ambient Brand Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[6%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[6%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, #123B8F 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <SectionTitle
          subtitle="Industries We Serve"
          title={
            <>
              Tailored Digital Solutions Across{" "}
              <span className="text-blue-gradient">Key Industries</span>
            </>
          }
          description="We partner with businesses across diverse sectors to engineer web platforms, mobile apps, and scalable systems shaped around real industry workflows."
          align="center"
        />

        {/* Selected Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredIndustries.map((industry, idx) => {
            const projects = getIndustryProjects(industry);
            const leadProject = projects[0];

            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group bg-white rounded-[24px] border border-[rgba(18,59,143,0.09)] shadow-[0_6px_24px_rgba(18,59,143,0.04)] hover:border-blue-400/50 hover:shadow-[0_18px_42px_rgba(18,59,143,0.1)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  {/* Visual Thumbnail */}
                  <div className="relative aspect-[16/10] w-full bg-[#F4F7FD] overflow-hidden border-b border-slate-100">
                    <Image
                      src={industry.coverImage}
                      alt={`${industry.title} solutions`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />

                    {/* Icon Badge */}
                    <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border border-blue-100 text-[#123B8F] flex items-center justify-center shadow-sm group-hover:bg-[#123B8F] group-hover:border-[#123B8F] group-hover:text-white transition-all duration-300">
                      <IndustryIcon name={industry.icon} size={19} />
                    </div>

                    {projects.length > 0 && (
                      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#123B8F] text-[11px] font-bold shadow-sm border border-blue-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                        {projects.length}{" "}
                        {projects.length === 1 ? "Project" : "Projects"}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading text-xl font-bold text-slate-900 mb-2 group-hover:text-[#123B8F] transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
                      {industry.shortDescription}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                      <span className="text-xs font-semibold text-slate-500 truncate">
                        {leadProject
                          ? `Project: ${leadProject.title.split(/\s*[–—]\s*/)[0]}`
                          : industry.tagline}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#123B8F] group-hover:text-[#3B82F6] shrink-0">
                        <span>Explore</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link href="/industries" className="btn-primary-luxury group">
            <span>Explore All Industries</span>
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/case-studies"
            className="btn-secondary-luxury !py-3.5 !px-7 !text-sm"
          >
            <span>View Case Studies</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
